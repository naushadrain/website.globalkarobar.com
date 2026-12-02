"use client";
import { LANGUAGE_TYPE } from "../../../types/global.types";
import { Globe } from "lucide-react";

export default function LanguageSelect({
  lang,
  setLang
}: {
  lang: LANGUAGE_TYPE;
  setLang: (v: LANGUAGE_TYPE) => void;
}) {
  return (
    <div className="relative">
      <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600 w-4 h-4 pointer-events-none" />
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as LANGUAGE_TYPE)}
        className="pl-9 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0e74bc] appearance-none bg-gray-50 text-gray-900 cursor-pointer"
      >
        <option value="ne">Buy from Nepal</option>
        <option value="cn">Buy from China</option>
      </select>
    </div>
  );
}
