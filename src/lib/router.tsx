import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: "/",
  search: "",
  navigate: () => {},
});

function parseLocation() {
  if (typeof window === "undefined") {
    return { pathname: "/", search: "" };
  }
  const raw = window.location.pathname || "/";
  const normalized = raw.length > 1 && raw.endsWith("/") ? raw.slice(0, -1) : raw;
  return {
    pathname: normalized || "/",
    search: window.location.search || "",
  };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [loc, setLoc] = useState(parseLocation);

  useEffect(() => {
    const onPopState = () => {
      setLoc(parseLocation());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === "undefined") return;
    if (to.startsWith("#")) {
      const el = document.querySelector(to);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const url = new URL(to, window.location.origin);
    const nextPath =
      url.pathname.length > 1 && url.pathname.endsWith("/")
        ? url.pathname.slice(0, -1)
        : url.pathname || "/";
    const full = nextPath + url.search + url.hash;
    window.history.pushState({}, "", full);
    setLoc({ pathname: nextPath, search: url.search });

    if (url.hash) {
      requestAnimationFrame(() => {
        const el = document.querySelector(url.hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname: loc.pathname, search: loc.search, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function usePathname(): string {
  return useContext(RouterContext).pathname;
}

export function useSearchParams(): URLSearchParams {
  const { search } = useContext(RouterContext);
  return new URLSearchParams(search);
}

export function useNavigate(): (to: string) => void {
  return useContext(RouterContext).navigate;
}

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export function Link({ href, onClick, children, ...rest }: LinkProps) {
  const navigate = useNavigate();
  const isExternal =
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:");

  if (isExternal) {
    return (
      <a href={href} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <a
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.altKey ||
          e.ctrlKey ||
          e.shiftKey ||
          rest.target === "_blank"
        ) {
          return;
        }
        e.preventDefault();
        navigate(href);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
