"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang } from "@/config/client";
import { track } from "@/lib/track";

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "ru", setLang: () => {} });
export const useLang = () => useContext(Ctx);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setL] = useState<Lang>("ru");
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("lang");
    const saved = q || localStorage.getItem("lang");
    if (saved === "kz" || saved === "ru") {
      setL(saved);
      document.documentElement.lang = saved === "kz" ? "kk" : "ru";
    }
  }, []);
  const setLang = (l: Lang) => {
    setL(l);
    localStorage.setItem("lang", l);
    document.documentElement.lang = l === "kz" ? "kk" : "ru";
    track("lang", { lang: l });
  };
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}
