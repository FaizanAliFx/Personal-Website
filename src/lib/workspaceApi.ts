export class WorkspaceApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "WorkspaceApiError";
    this.status = status;
  }
}

function isWorkspaceRateLimited(status: number, message: string): boolean {
  const lower = message.toLowerCase();
  return (
    status === 429 ||
    lower.includes("rate exceeded") ||
    lower.includes("rate limit") ||
    lower.includes("quota exceeded") ||
    lower.includes("user-rate limit")
  );
}

async function apiFetch<T>(
  url: string,
  token: string,
  init: RequestInit = {},
  attempt = 0
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${token}`);
  if (init.body && !(init.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(url, { ...init, headers });
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const text = await res.text();
      if (text) {
        const errBody = JSON.parse(text) as { error?: { message?: string } };
        if (errBody?.error?.message) {
          message = errBody.error.message;
        }
      }
    } catch {
      // keep default message
    }
    if (attempt < 2 && isWorkspaceRateLimited(res.status, message)) {
      const delay = 800 * 2 ** attempt + Math.floor(Math.random() * 250);
      await new Promise((resolve) => setTimeout(resolve, delay));
      return apiFetch<T>(url, token, init, attempt + 1);
    }
    throw new WorkspaceApiError(
      isWorkspaceRateLimited(res.status, message)
        ? "Too many Google Workspace requests right now. Please wait a few seconds and try again."
        : message,
      res.status
    );
  }
  if (res.status === 204) {
    return undefined as T;
  }
  return res.json() as Promise<T>;
}

/* ---------------- GOOGLE DRIVE ---------------- */

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  size?: string;
  webViewLink?: string;
  parents?: string[];
}

export async function listDriveFiles(
  token: string,
  options: { query?: string; mimeFilter?: string; pageSize?: number } = {}
): Promise<DriveFile[]> {
  const qParts = ["trashed = false"];
  if (options.query?.trim()) {
    const escaped = options.query.trim().replace(/\\/g, "\\\\").replace(/'/g, "\\'");
    qParts.push(`name contains '${escaped}'`);
  }
  if (options.mimeFilter && options.mimeFilter !== "all") {
    if (options.mimeFilter === "folder") {
      qParts.push("mimeType = 'application/vnd.google-apps.folder'");
    } else if (options.mimeFilter === "spreadsheet") {
      qParts.push("mimeType = 'application/vnd.google-apps.spreadsheet'");
    } else if (options.mimeFilter === "document") {
      qParts.push("mimeType = 'application/vnd.google-apps.document'");
    } else if (options.mimeFilter === "media") {
      qParts.push("(mimeType contains 'image/' or mimeType contains 'video/')");
    }
  }
  const params = new URLSearchParams({
    q: qParts.join(" and "),
    pageSize: String(options.pageSize ?? 40),
    orderBy: "modifiedTime desc",
    fields: "files(id,name,mimeType,modifiedTime,size,webViewLink,parents)",
  });
  const data = await apiFetch<{ files?: DriveFile[] }>(
    `https://www.googleapis.com/drive/v3/files?${params.toString()}`,
    token
  );
  return data.files ?? [];
}

export async function createDriveFolder(token: string, name: string): Promise<DriveFile> {
  return apiFetch<DriveFile>(
    "https://www.googleapis.com/drive/v3/files?fields=id,name,mimeType,modifiedTime,webViewLink",
    token,
    {
      method: "POST",
      body: JSON.stringify({
        name,
        mimeType: "application/vnd.google-apps.folder",
      }),
    }
  );
}

export async function uploadDriveFile(token: string, file: File): Promise<DriveFile> {
  const metadata = {
    name: file.name,
    mimeType: file.type || "application/octet-stream",
  };
  const form = new FormData();
  form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
  form.append("file", file);

  const res = await fetch(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,modifiedTime,size,webViewLink",
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: form,
    }
  );
  if (!res.ok) {
    let message = `Upload failed (${res.status})`;
    try {
      const errBody = await res.json();
      if (errBody?.error?.message) message = errBody.error.message;
    } catch {
      // ignore
    }
    throw new WorkspaceApiError(message, res.status);
  }
  return res.json() as Promise<DriveFile>;
}

export async function deleteDriveFile(token: string, fileId: string): Promise<void> {
  await apiFetch<void>(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`, token, {
    method: "DELETE",
  });
}

/* ---------------- GOOGLE SHEETS ---------------- */

export interface SheetTabMeta {
  sheetId: number;
  title: string;
  rowCount: number;
  columnCount: number;
}

export interface SpreadsheetMeta {
  spreadsheetId: string;
  title: string;
  sheets: SheetTabMeta[];
  spreadsheetUrl?: string;
}

export async function listSpreadsheets(token: string): Promise<DriveFile[]> {
  return listDriveFiles(token, { mimeFilter: "spreadsheet", pageSize: 30 });
}

export async function getSpreadsheetMetadata(
  token: string,
  spreadsheetId: string
): Promise<SpreadsheetMeta> {
  const data = await apiFetch<{
    spreadsheetId: string;
    spreadsheetUrl?: string;
    properties?: { title?: string };
    sheets?: Array<{
      properties?: {
        sheetId?: number;
        title?: string;
        gridProperties?: { rowCount?: number; columnCount?: number };
      };
    }>;
  }>(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      spreadsheetId
    )}?fields=spreadsheetId,spreadsheetUrl,properties.title,sheets.properties`,
    token
  );

  return {
    spreadsheetId: data.spreadsheetId,
    title: data.properties?.title || "Untitled Spreadsheet",
    spreadsheetUrl: data.spreadsheetUrl,
    sheets: (data.sheets ?? []).map((s) => ({
      sheetId: s.properties?.sheetId ?? 0,
      title: s.properties?.title ?? "Sheet1",
      rowCount: s.properties?.gridProperties?.rowCount ?? 1000,
      columnCount: s.properties?.gridProperties?.columnCount ?? 26,
    })),
  };
}

export async function readSheetValues(
  token: string,
  spreadsheetId: string,
  sheetTitle: string,
  cellRange = "A1:Z100"
): Promise<string[][]> {
  const escapedTitle = sheetTitle.replace(/'/g, "''");
  const fullRange = `'${escapedTitle}'!${cellRange}`;
  const data = await apiFetch<{ values?: string[][] }>(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      spreadsheetId
    )}/values/${encodeURIComponent(fullRange)}`,
    token
  );
  return data.values ?? [];
}

export async function appendSheetRow(
  token: string,
  spreadsheetId: string,
  sheetTitle: string,
  values: string[]
): Promise<void> {
  const escapedTitle = sheetTitle.replace(/'/g, "''");
  const range = `'${escapedTitle}'!A1`;
  await apiFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      spreadsheetId
    )}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    token,
    {
      method: "POST",
      body: JSON.stringify({ values: [values] }),
    }
  );
}

export async function updateSheetCell(
  token: string,
  spreadsheetId: string,
  sheetTitle: string,
  cellA1: string,
  value: string
): Promise<void> {
  const escapedTitle = sheetTitle.replace(/'/g, "''");
  const range = `'${escapedTitle}'!${cellA1}`;
  await apiFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      spreadsheetId
    )}/values/${encodeURIComponent(range)}?valueInputOption=USER_ENTERED`,
    token,
    {
      method: "PUT",
      body: JSON.stringify({ values: [[value]] }),
    }
  );
}

export async function createSpreadsheet(
  token: string,
  title: string,
  firstTabName = "Campaigns"
): Promise<SpreadsheetMeta> {
  const data = await apiFetch<{
    spreadsheetId: string;
    spreadsheetUrl?: string;
    properties?: { title?: string };
    sheets?: Array<{
      properties?: {
        sheetId?: number;
        title?: string;
        gridProperties?: { rowCount?: number; columnCount?: number };
      };
    }>;
  }>("https://sheets.googleapis.com/v4/spreadsheets", token, {
    method: "POST",
    body: JSON.stringify({
      properties: { title },
      sheets: [{ properties: { title: firstTabName } }],
    }),
  });

  return {
    spreadsheetId: data.spreadsheetId,
    title: data.properties?.title || title,
    spreadsheetUrl: data.spreadsheetUrl,
    sheets: (data.sheets ?? []).map((s) => ({
      sheetId: s.properties?.sheetId ?? 0,
      title: s.properties?.title ?? firstTabName,
      rowCount: s.properties?.gridProperties?.rowCount ?? 1000,
      columnCount: s.properties?.gridProperties?.columnCount ?? 26,
    })),
  };
}

/* ---------------- GOOGLE CALENDAR ---------------- */

export interface CalendarInfo {
  id: string;
  summary: string;
  primary?: boolean;
  timeZone?: string;
  accessRole?: string;
}

export interface CalendarEvent {
  id: string;
  summary?: string;
  description?: string;
  location?: string;
  htmlLink?: string;
  hangoutLink?: string;
  start?: { dateTime?: string; date?: string; timeZone?: string };
  end?: { dateTime?: string; date?: string; timeZone?: string };
  attendees?: Array<{ email: string; responseStatus?: string }>;
}

export interface EventPayload {
  summary: string;
  description?: string;
  location?: string;
  startDateTime: string;
  endDateTime: string;
  timeZone?: string;
  attendeeEmails?: string[];
}

export async function listCalendars(token: string): Promise<CalendarInfo[]> {
  const data = await apiFetch<{ items?: CalendarInfo[] }>(
    "https://www.googleapis.com/calendar/v3/users/me/calendarList",
    token
  );
  return data.items ?? [];
}

export async function listCalendarEvents(
  token: string,
  calendarId = "primary",
  maxResults = 25
): Promise<CalendarEvent[]> {
  const params = new URLSearchParams({
    timeMin: new Date().toISOString(),
    singleEvents: "true",
    orderBy: "startTime",
    maxResults: String(maxResults),
  });
  const data = await apiFetch<{ items?: CalendarEvent[] }>(
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
      calendarId
    )}/events?${params.toString()}`,
    token
  );
  return data.items ?? [];
}

export async function createCalendarEvent(
  token: string,
  calendarId: string,
  payload: EventPayload
): Promise<CalendarEvent> {
  const tz = payload.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const body: Record<string, unknown> = {
    summary: payload.summary,
    description: payload.description || undefined,
    location: payload.location || undefined,
    start: { dateTime: payload.startDateTime, timeZone: tz },
    end: { dateTime: payload.endDateTime, timeZone: tz },
  };
  if (payload.attendeeEmails && payload.attendeeEmails.length > 0) {
    body.attendees = payload.attendeeEmails.map((email) => ({ email }));
  }
  return apiFetch<CalendarEvent>(
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events`,
    token,
    { method: "POST", body: JSON.stringify(body) }
  );
}

export async function updateCalendarEvent(
  token: string,
  calendarId: string,
  eventId: string,
  payload: EventPayload
): Promise<CalendarEvent> {
  const tz = payload.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const body: Record<string, unknown> = {
    summary: payload.summary,
    description: payload.description || "",
    location: payload.location || "",
    start: { dateTime: payload.startDateTime, timeZone: tz },
    end: { dateTime: payload.endDateTime, timeZone: tz },
  };
  if (payload.attendeeEmails) {
    body.attendees = payload.attendeeEmails.map((email) => ({ email }));
  }
  return apiFetch<CalendarEvent>(
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
      calendarId
    )}/events/${encodeURIComponent(eventId)}`,
    token,
    { method: "PATCH", body: JSON.stringify(body) }
  );
}

export async function deleteCalendarEvent(
  token: string,
  calendarId: string,
  eventId: string
): Promise<void> {
  await apiFetch<void>(
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
      calendarId
    )}/events/${encodeURIComponent(eventId)}`,
    token,
    { method: "DELETE" }
  );
}

/* ---------------- GOOGLE MEET ---------------- */

export type MeetAccessType = "OPEN" | "TRUSTED" | "RESTRICTED";
export type MeetEntryPointAccess = "ALL" | "CREATOR_APP_ONLY";

export interface MeetSpaceConfig {
  accessType?: MeetAccessType;
  entryPointAccess?: MeetEntryPointAccess;
}

export interface MeetSpace {
  name: string;
  meetingUri?: string;
  meetingCode?: string;
  config?: MeetSpaceConfig;
  activeConference?: {
    conferenceRecord?: string;
  };
}

export interface MeetConferenceRecord {
  name: string;
  startTime?: string;
  endTime?: string;
  expireTime?: string;
  space?: string;
}

export interface MeetParticipant {
  name: string;
  earliestStartTime?: string;
  latestEndTime?: string;
  signedinUser?: { user?: string; displayName?: string };
  anonymousUser?: { displayName?: string };
  phoneUser?: { displayName?: string };
}

function normalizeSpacePath(spaceIdOrCode: string): string {
  const cleaned = spaceIdOrCode.trim();
  if (cleaned.startsWith("spaces/")) return cleaned;
  return `spaces/${cleaned}`;
}

export async function createMeetSpace(
  token: string,
  config?: MeetSpaceConfig
): Promise<MeetSpace> {
  const body = config ? { config } : {};
  return apiFetch<MeetSpace>("https://meet.googleapis.com/v2/spaces", token, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function getMeetSpace(
  token: string,
  spaceIdOrCode: string
): Promise<MeetSpace> {
  const spacePath = normalizeSpacePath(spaceIdOrCode);
  return apiFetch<MeetSpace>(`https://meet.googleapis.com/v2/${spacePath}`, token);
}

export async function updateMeetSpaceConfig(
  token: string,
  spaceName: string,
  config: MeetSpaceConfig
): Promise<MeetSpace> {
  const spacePath = normalizeSpacePath(spaceName);
  const masks: string[] = [];
  if (config.accessType) masks.push("config.accessType");
  if (config.entryPointAccess) masks.push("config.entryPointAccess");
  const query = masks.length > 0 ? `?updateMask=${encodeURIComponent(masks.join(","))}` : "";
  return apiFetch<MeetSpace>(
    `https://meet.googleapis.com/v2/${spacePath}${query}`,
    token,
    {
      method: "PATCH",
      body: JSON.stringify({ config }),
    }
  );
}

export async function endActiveMeetConference(
  token: string,
  spaceName: string
): Promise<void> {
  const spacePath = normalizeSpacePath(spaceName);
  await apiFetch<void>(
    `https://meet.googleapis.com/v2/${spacePath}:endActiveConference`,
    token,
    {
      method: "POST",
      body: JSON.stringify({}),
    }
  );
}

export async function listMeetConferenceRecords(
  token: string,
  pageSize = 20
): Promise<MeetConferenceRecord[]> {
  const params = new URLSearchParams({
    pageSize: String(pageSize),
  });
  const data = await apiFetch<{ conferenceRecords?: MeetConferenceRecord[] }>(
    `https://meet.googleapis.com/v2/conferenceRecords?${params.toString()}`,
    token
  );
  return data.conferenceRecords ?? [];
}

export async function listMeetParticipants(
  token: string,
  conferenceRecordName: string,
  pageSize = 30
): Promise<MeetParticipant[]> {
  const params = new URLSearchParams({
    pageSize: String(pageSize),
  });
  const data = await apiFetch<{ participants?: MeetParticipant[] }>(
    `https://meet.googleapis.com/v2/${conferenceRecordName}/participants?${params.toString()}`,
    token
  );
  return data.participants ?? [];
}

/* ---------------- GMAIL ---------------- */

export interface GmailHeader {
  name: string;
  value: string;
}

export interface GmailMessagePart {
  mimeType?: string;
  body?: { data?: string; size?: number };
  parts?: GmailMessagePart[];
}

export interface GmailMessage {
  id: string;
  threadId: string;
  labelIds?: string[];
  snippet?: string;
  internalDate?: string;
  payload?: {
    headers?: GmailHeader[];
    mimeType?: string;
    body?: { data?: string; size?: number };
    parts?: GmailMessagePart[];
  };
}

export interface GmailSummary {
  id: string;
  threadId: string;
  subject: string;
  from: string;
  to: string;
  date: string;
  snippet: string;
  unread: boolean;
  bodyText: string;
}

function getHeader(headers: GmailHeader[] | undefined, name: string): string {
  const found = headers?.find((h) => h.name.toLowerCase() === name.toLowerCase());
  return found?.value ?? "";
}

function decodeBase64Url(data: string | undefined): string {
  if (!data) return "";
  try {
    const base64 = data.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder("utf-8", { fatal: false }).decode(bytes);
  } catch {
    return "";
  }
}

function extractPlainBody(payload: GmailMessage["payload"]): string {
  if (!payload) return "";
  if (payload.mimeType === "text/plain" && payload.body?.data) {
    return decodeBase64Url(payload.body.data);
  }
  const stack: GmailMessagePart[] = [...(payload.parts ?? [])];
  while (stack.length > 0) {
    const part = stack.shift()!;
    if (part.mimeType === "text/plain" && part.body?.data) {
      return decodeBase64Url(part.body.data);
    }
    if (part.parts) stack.push(...part.parts);
  }
  if (payload.body?.data) {
    return decodeBase64Url(payload.body.data)
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  return "";
}

function encodeBase64UrlUtf8(raw: string): string {
  const bytes = new TextEncoder().encode(raw);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function toGmailSummary(msg: GmailMessage): GmailSummary {
  const headers = msg.payload?.headers;
  return {
    id: msg.id,
    threadId: msg.threadId,
    subject: getHeader(headers, "Subject") || "(No subject)",
    from: getHeader(headers, "From") || "Unknown sender",
    to: getHeader(headers, "To"),
    date: getHeader(headers, "Date"),
    snippet: msg.snippet || "",
    unread: Boolean(msg.labelIds?.includes("UNREAD")),
    bodyText: extractPlainBody(msg.payload) || msg.snippet || "",
  };
}

export async function listGmailMessages(
  token: string,
  options: { query?: string; labelId?: string; maxResults?: number } = {}
): Promise<GmailSummary[]> {
  const params = new URLSearchParams({
    maxResults: String(options.maxResults ?? 20),
  });
  if (options.query?.trim()) {
    params.set("q", options.query.trim());
  }
  if (options.labelId && options.labelId !== "ALL") {
    params.set("labelIds", options.labelId);
  }
  const listData = await apiFetch<{ messages?: Array<{ id: string; threadId: string }> }>(
    `https://gmail.googleapis.com/gmail/v1/users/me/messages?${params.toString()}`,
    token
  );
  const refs = listData.messages ?? [];
  if (refs.length === 0) return [];

  const limited = refs.slice(0, 15);
  const details: GmailMessage[] = [];
  const batchSize = 5;
  for (let i = 0; i < limited.length; i += batchSize) {
    const chunk = limited.slice(i, i + batchSize);
    const chunkResults = await Promise.all(
      chunk.map((ref) =>
        apiFetch<GmailMessage>(
          `https://gmail.googleapis.com/gmail/v1/users/me/messages/${encodeURIComponent(
            ref.id
          )}?format=metadata&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=To&metadataHeaders=Date`,
          token
        )
      )
    );
    details.push(...chunkResults);
  }
  return details.map(toGmailSummary);
}

export async function getGmailMessage(token: string, messageId: string): Promise<GmailSummary> {
  const data = await apiFetch<GmailMessage>(
    `https://gmail.googleapis.com/gmail/v1/users/me/messages/${encodeURIComponent(
      messageId
    )}?format=full`,
    token
  );
  return toGmailSummary(data);
}

export async function sendGmailMessage(
  token: string,
  payload: { to: string; subject: string; body: string; threadId?: string }
): Promise<{ id: string; threadId: string }> {
  const lines = [
    `To: ${payload.to.trim()}`,
    `Subject: ${payload.subject.trim()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "",
    payload.body,
  ];
  const raw = encodeBase64UrlUtf8(lines.join("\r\n"));
  const body: Record<string, string> = { raw };
  if (payload.threadId) body.threadId = payload.threadId;

  return apiFetch<{ id: string; threadId: string }>(
    "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
    token,
    {
      method: "POST",
      body: JSON.stringify(body),
    }
  );
}

export async function markGmailRead(token: string, messageId: string): Promise<void> {
  await apiFetch(
    `https://gmail.googleapis.com/gmail/v1/users/me/messages/${encodeURIComponent(
      messageId
    )}/modify`,
    token,
    {
      method: "POST",
      body: JSON.stringify({ removeLabelIds: ["UNREAD"] }),
    }
  );
}

export async function trashGmailMessage(token: string, messageId: string): Promise<void> {
  await apiFetch(
    `https://gmail.googleapis.com/gmail/v1/users/me/messages/${encodeURIComponent(
      messageId
    )}/trash`,
    token,
    { method: "POST" }
  );
}


