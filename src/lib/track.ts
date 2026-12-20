"use client";

/** Владелец (?me=1) и localhost не отслеживаются. ?me=0 — снова включить. */
function ignored() {
  try {
    const me = new URLSearchParams(location.search).get("me");
    if (me === "1") localStorage.setItem("me", "1");
    if (me === "0") localStorage.removeItem("me");
    if (localStorage.getItem("me") === "1") return true;
  } catch {}
  return ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
}

export function track(type: "visit" | "whatsapp" | "lang" | "form", extra: Record<string, string> = {}) {
  if (ignored()) return;
  try {
    fetch("/api/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, path: location.pathname, ...extra }),
      keepalive: true,
    }).catch(() => {});
  } catch {}
}

/** Визит: через 2.5 сек (бот предпросмотра WhatsApp не ждёт), 1 раз за сессию. */
export function trackVisitOnce(): () => void {
  const t = setTimeout(() => {
    const key = "visit:" + location.pathname;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    track("visit");
  }, 2500);
  return () => clearTimeout(t);
}
