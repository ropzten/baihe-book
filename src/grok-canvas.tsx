import { useEffect, type ReactNode } from "react";

export {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
export type {
  ChangeEvent,
  CSSProperties,
  FocusEvent,
  FormEvent,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
  ReactNode,
  RefObject,
  SyntheticEvent,
} from "react";

export function withBase(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL || "/";
  const prefix = base.endsWith("/") ? base : `${base}/`;
  if (!path || path === "/") return prefix;
  return prefix + path.replace(/^\//, "");
}

function isCatalogHome(pathname: string): boolean {
  const home = withBase("/");
  const alias = withBase("/52shuku/52shuku-beranda/");
  const trimmed = pathname.endsWith("/") || pathname === "/" ? pathname : `${pathname}/`;
  return trimmed === home || trimmed === alias || pathname === home.replace(/\/$/, "");
}

export function Page({
  title,
  children,
}: {
  title: string;
  summary?: string;
  width?: "column" | "wide" | "full";
  children?: ReactNode;
}) {
  useEffect(() => {
    document.title = title;
  }, [title]);

  const onHome = typeof window !== "undefined" && isCatalogHome(window.location.pathname);

  return (
    <div className="canvas-page">
      {onHome ? null : (
        <a className="arsip-back" href={withBase("/")}>
          kembali ke beranda
        </a>
      )}
      {children}
      <footer className="library-footer">
        <div>Daftar pustaka kita</div>
        <div className="library-links">
          <a href="https://ropzten.github.io/daftar-pustaka/" target="_blank" rel="noopener noreferrer">Daftar pustaka</a>
          <span aria-hidden="true">·</span>
          <a href="https://ropzten.github.io/fanfic-book/" target="_blank" rel="noopener noreferrer">Fanfic book</a>
          <span aria-hidden="true">·</span>
          <span className="library-here">Baihe book</span>
        </div>
      </footer>
    </div>
  );
}
