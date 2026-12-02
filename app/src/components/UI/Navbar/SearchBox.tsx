"use client";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import SearchSuggestions from "./SearchSuggestions";

export default function SearchBox() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [show, setShow] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setQuery(v);
    if (!v) return setShow(false);
  };

  const search = (text: string) => {
    if (!text) return;
    router.push(`/products/search/${encodeURIComponent(text)}`);
    setShow(false);
    setQuery("");
  };

  return (
    <div className="relative w-full">
      <div className="relative flex">
        {/* Input */}
        <input
          value={query}
          onChange={handleChange}
          placeholder="Search in Global Karobar...."
          className="w-full pr-14 pl-4 py-2 bg-gray-100 border border-gray-200 rounded-md text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f85606] focus:border-transparent"
          onKeyDown={(e) => e.key === "Enter" && search(query)}
        />

        {/* Search Button */}
        <button
          onClick={() => search(query)}
          className="absolute right-0 cursor-pointer top-0 h-full px-4 bg-[#f85606] hover:bg-[#e44d00] text-white rounded-r-md flex items-center justify-center transition"
        >
          <Search size={20} />
        </button>
      </div>

      {show && suggestions.length > 0 && (
        <SearchSuggestions items={suggestions} onSelect={search} />
      )}
    </div>
  );
}