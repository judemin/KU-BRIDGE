import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LANGUAGES, searchLanguages } from "../languages.js";
import { useApp } from "../context.jsx";
import RouteIcon from "./RouteIcon.jsx";

export default function LanguagePicker() {
  const { lang, tx, setLocale } = useApp();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const trigger = useRef(null), dialog = useRef(null), search = useRef(null);
  const label = LANGUAGES.find(([code]) => code === lang)?.[1];
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    search.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") { event.preventDefault(); setOpen(false); }
      if (event.key !== "Tab") return;
      const nodes = dialog.current?.querySelectorAll('button, input');
      if (!nodes?.length) return;
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      trigger.current?.focus();
    };
  }, [open]);
  return (
    <>
      <button className="language-trigger" ref={trigger} aria-label={`${tx("locale")}: ${label}`}
        aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? "language-dialog" : undefined}
        onClick={() => { setQuery(""); setOpen(true); }}>
        <RouteIcon name="globe" size={17} /><span lang={lang}>{label}</span>
        <span aria-hidden="true">⌄</span>
      </button>
      {open && createPortal(
        <div className="language-backdrop" onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
          <section id="language-dialog" className="language-dialog" role="dialog" aria-modal="true"
            aria-labelledby="language-title" ref={dialog}>
            <div className="language-dialog-heading">
              <h2 id="language-title">{tx("chooseLanguage")}</h2>
              <button type="button" className="language-close" aria-label={tx("close")} onClick={() => setOpen(false)}>
                <RouteIcon name="x" size={20} />
              </button>
            </div>
            <label className="language-search" htmlFor="language-search">{tx("searchLanguage")}</label>
            <input id="language-search" type="search" autoComplete="off" ref={search}
              value={query} onChange={(event) => setQuery(event.target.value)} placeholder={tx("searchLanguageHint")} />
            <ul className="language-results">
              {searchLanguages(query).map(([code, name]) => (
                <li key={code}><button type="button" aria-label={`Language ${name}`} aria-pressed={lang === code}
                  onClick={() => { setLocale(code); setOpen(false); }}>
                  <span lang={code}>{name}</span><small>{code.toUpperCase()}</small>
                  {code === lang && <RouteIcon name="check" size={18} />}
                </button></li>
              ))}
            </ul>
            {!searchLanguages(query).length && <p className="language-empty" role="status">{tx("noLanguages")}</p>}
          </section>
        </div>, document.body)}
    </>
  );
}
