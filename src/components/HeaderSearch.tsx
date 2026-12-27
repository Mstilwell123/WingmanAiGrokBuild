"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { searchHeaderCatalog, type HeaderSearchResult } from "@/lib/headerSearch";

export function HeaderSearch() {
  const router = useRouter();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => searchHeaderCatalog(query), [query]);

  const close = useCallback(() => {
    setOpen(false);
    setActiveIndex(0);
  }, []);

  const reset = useCallback(() => {
    setQuery("");
    setOpen(false);
    setActiveIndex(0);
  }, []);

  const goTo = useCallback(
    (result: HeaderSearchResult) => {
      reset();
      inputRef.current?.blur();
      router.push(result.href);
    },
    [reset, router],
  );

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        close();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [close]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    if (!open && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      setOpen(true);
      return;
    }

    if (!open || results.length === 0) {
      if (event.key === "Enter" && results[0]) {
        event.preventDefault();
        goTo(results[0]);
      }
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + results.length) % results.length);
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      const chosen = results[activeIndex] ?? results[0];
      if (chosen) goTo(chosen);
    }
  }

  const showDropdown = open && results.length > 0;
  const activeId = showDropdown ? `${listId}-option-${activeIndex}` : undefined;

  return (
    <div className="header-search" ref={rootRef}>
      <label className="sr-only" htmlFor="header-search-input">
        Search categories and everyday situations
      </label>
      <div className="header-search-field">
        <svg
          className="header-search-icon"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          ref={inputRef}
          id="header-search-input"
          className="header-search-input bg-white text-[#26324a] placeholder:text-slate-500"
          type="search"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={showDropdown}
          aria-controls={listId}
          aria-activedescendant={activeId}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="Search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
        {query ? (
          <button
            type="button"
            className="header-search-clear"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setOpen(true);
              inputRef.current?.focus();
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        ) : null}
      </div>
      {showDropdown ? (
        <ul
          id={listId}
          className="header-search-dropdown bg-white text-[#26324a] border border-[#dbe6f5] shadow-lg rounded-xl"
          role="listbox"
          aria-label="Search suggestions"
        >
          {results.map((result, index) => (
            <li key={result.id} role="presentation">
              <button
                type="button"
                id={`${listId}-option-${index}`}
                className={
                  index === activeIndex
                    ? "header-search-option is-active"
                    : "header-search-option"
                }
                role="option"
                aria-selected={index === activeIndex}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => goTo(result)}
              >
                <span className="header-search-option-title">{result.title}</span>
                <span className="header-search-option-subtitle">{result.subtitle}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
