import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import firebaseConfig from "../../firebase-applet-config.json";

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error("Firestore Error:", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Validate connection on boot (non-blocking)
export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, "test", "connection"));
  } catch (error) {
    if (error instanceof Error && error.message.includes("the client is offline")) {
      console.error("Please check your Firebase configuration.");
    }
  }
}

void testConnection();

export const INQUIRY_LIMITS = {
  nameMax: 120,
  emailMax: 180,
  storeUrlMax: 300,
  packageMax: 80,
  messageMax: 2000,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};

export interface InquiryInput {
  name: string;
  email: string;
  storeUrl?: string;
  selectedPackage?: string;
  message: string;
}

export async function saveInquiryToFirestore(input: InquiryInput): Promise<void> {
  const name = input.name.trim().slice(0, INQUIRY_LIMITS.nameMax);
  const email = input.email.trim().slice(0, INQUIRY_LIMITS.emailMax);
  const storeUrl = (input.storeUrl ?? "").trim().slice(0, INQUIRY_LIMITS.storeUrlMax);
  const selectedPackage = (input.selectedPackage ?? "").trim().slice(0, INQUIRY_LIMITS.packageMax);
  const message = input.message.trim().slice(0, INQUIRY_LIMITS.messageMax);

  if (!name || !message || !INQUIRY_LIMITS.emailPattern.test(email)) {
    throw new Error("Please enter a valid name, email address, and project message.");
  }

  const path = "inquiries";
  try {
    await addDoc(collection(db, path), {
      name,
      email,
      storeUrl,
      selectedPackage,
      message,
      status: "new",
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export interface SavedAiReport {
  id: string;
  ownerId: string;
  kind: "audit" | "creative";
  title: string;
  content: string;
  createdAt?: unknown;
}

export async function saveAiReport(
  uid: string,
  kind: "audit" | "creative",
  title: string,
  content: string
): Promise<string> {
  const path = `users/${uid}/aiReports`;
  try {
    const ref = await addDoc(collection(db, path), {
      ownerId: uid,
      kind,
      title: title.trim().slice(0, 160) || "Saved AI Report",
      content: content.trim().slice(0, 12000),
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function listAiReports(uid: string): Promise<SavedAiReport[]> {
  const path = `users/${uid}/aiReports`;
  try {
    const q = query(
      collection(db, path),
      where("ownerId", "==", uid),
      orderBy("createdAt", "desc"),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<SavedAiReport, "id">),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteAiReport(uid: string, reportId: string): Promise<void> {
  const path = `users/${uid}/aiReports/${reportId}`;
  try {
    await deleteDoc(doc(db, "users", uid, "aiReports", reportId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
