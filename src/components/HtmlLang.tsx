// HtmlLang component – syncs document language and direction with store context
"use client";

import { useEffect } from "react";
import { useStore } from "./StoreContext";

export default function HtmlLang() {
  const { lang } = useStore();

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", dir);
  }, [lang]);

  return null;
}
