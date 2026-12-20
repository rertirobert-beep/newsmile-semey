import { NextResponse } from "next/server";
import { client } from "@/config/client";

export const runtime = "nodejs";

function device(ua: string) {
  const os = /iPhone|iPad|iPod/i.test(ua) ? "iOS" : /Android/i.test(ua) ? "Android" : /Windows/i.test(ua) ? "Windows" : /Mac OS X|Macintosh/i.test(ua) ? "macOS" : /Linux/i.test(ua) ? "Linux" : "?";
  const kind = /Mobi|iPhone|Android/i.test(ua) ? "📱 mobile" : "💻 desktop";
  const br = /Instagram/i.test(ua) ? "Instagram in-app" : /FBAN|FBAV/i.test(ua) ? "Facebook in-app" : /EdgA?\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /YaBrowser/.test(ua) ? "Yandex" : /Chrome|CriOS/.test(ua) ? "Chrome" : /Firefox|FxiOS/.test(ua) ? "Firefox" : /Safari/.test(ua) ? "Safari" : "?";
  return `${kind}, ${os}, ${br}`;
}

const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);
const TITLES: Record<string, string> = { visit: "👀 Визит", whatsapp: "💬 Клик WhatsApp", lang: "🌐 Смена языка", form: "📝 Заявка из формы" };

export async function POST(req: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return NextResponse.json({ ok: false, reason: "not configured" });

  let body: { type?: string; path?: string; lang?: string; detail?: string } = {};
  try { body = await req.json(); } catch {}
  const type = body.type && TITLES[body.type] ? body.type : "visit";
  const path = body.path === "/bio" ? "/bio" : "/";

  const host = req.headers.get("host") ?? "";
  if (/^(localhost|127\.|\[::1\])/.test(host)) return NextResponse.json({ ok: true, skipped: true });

  const rawCity = req.headers.get("x-vercel-ip-city");
  let city = "—";
  try { if (rawCity) city = decodeURIComponent(rawCity); } catch { city = rawCity ?? "—"; }

  const lines = [
    `${TITLES[type]} — <b>${esc(client.name)}</b>`,
    `Страница: ${path}`,
    ...(type === "lang" && body.lang ? [`Язык: ${esc(body.lang.slice(0, 5).toUpperCase())}`] : []),
    ...(body.detail ? [`Что: ${esc(String(body.detail).slice(0, 120))}`] : []),
    `Устройство: ${device(req.headers.get("user-agent") ?? "")}`,
    `Город: ${esc(city)}`,
  ];

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text: lines.join("\n"), parse_mode: "HTML" }),
    });
  } catch {}
  return NextResponse.json({ ok: true });
}
