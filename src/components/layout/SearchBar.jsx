import { useState } from "react";
import { FiSearch, FiLoader, FiMapPin } from "react-icons/fi";

export default function SearchBar({ onSearch, onLocate, locating }) {
  const [value, setValue] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const city = value.trim();
    if (city) onSearch(city);
  };

  return (
    <form onSubmit={submit} className="flex gap-3 flex-1 sm:flex-initial" role="search">
      <div className="relative flex-1 sm:w-72">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" />
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search a city…"
          aria-label="Search for a city"
          className="w-full h-12 pl-11 pr-4 rounded-xl glass-soft placeholder:text-white/45 outline-none focus:ring-2 focus:ring-aqua/60 transition"
        />
      </div>

      <button
        type="submit"
        aria-label="Search"
        className="h-12 w-12 rounded-xl glass-soft flex items-center justify-center hover:bg-white/25 transition shrink-0"
      >
        <FiSearch />
      </button>

      <button
        type="button"
        onClick={onLocate}
        aria-label="Use my current location"
        className="h-12 w-12 rounded-xl glass-soft flex items-center justify-center hover:bg-white/25 transition shrink-0"
      >
        {locating ? <FiLoader className="animate-spin" /> : <FiMapPin />}
      </button>
    </form>
  );
}
