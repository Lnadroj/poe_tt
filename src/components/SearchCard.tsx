// A saved trade search as a card with Open and Copy buttons; used on Trade and Farms.
import { useState } from "react";
import { tradeUrl, type TradeSearch } from "../data/tradeSearches";

export function CopyButton({ text, label: idle = "Copy" }: { text: string; label?: string }) {
  const [label, setLabel] = useState(idle);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setLabel("Copied");
    } catch {
      // Clipboard API needs HTTPS or localhost; fall back for plain-http LAN access.
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      setLabel(ok ? "Copied" : "Failed");
    }
    setTimeout(() => setLabel(idle), 1500);
  }

  return (
    <button type="button" className="btn btn-ghost" onClick={copy}>
      {label}
    </button>
  );
}

// Colour a tag by what it describes, so tiers and item level stand out at a glance.
function tagKind(tag: string): string {
  if (/^no\b/i.test(tag)) return "tag-no";
  if (/\bT1\b/.test(tag)) return "tag-t1";
  if (/\bT2/.test(tag)) return "tag-t2";
  if (/ilvl/i.test(tag)) return "tag-ilvl";
  if (/\bmods\b/i.test(tag)) return "tag-mods";
  return "";
}

export default function SearchCard({ search }: { search: TradeSearch }) {
  const url = tradeUrl(search);
  return (
    <li className={`search-card card-${search.rarity}`}>
      <div className="search-info">
        <h3 className={`search-name rarity-${search.rarity}`}>{search.label ?? search.name}</h3>
        {search.label && <div className={`search-base rarity-${search.rarity}`}>{search.name}</div>}
        <div className="tags">
          {search.tags.map((t) => (
            <span key={t} className={`tag ${tagKind(t)}`}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="search-actions">
        <a className="btn btn-primary" href={url} target="_blank" rel="noopener noreferrer">
          Open
        </a>
        {search.regex ? <CopyButton text={search.regex} label="Copy regex" /> : <CopyButton text={url} />}
      </div>
    </li>
  );
}
