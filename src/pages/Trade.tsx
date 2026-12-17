import { useState } from "react";
import { TRADE_GROUPS, tradeUrl, type Rarity, type TradeSearch } from "../data/tradeSearches";

function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState("Copy");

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
    setTimeout(() => setLabel("Copy"), 1500);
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

function SearchRow({ search }: { search: TradeSearch }) {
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
        <CopyButton text={url} />
      </div>
    </li>
  );
}

// Column order within a group; rarities with no searches are skipped.
const RARITY_ORDER: Rarity[] = ["normal", "magic", "rare", "unique"];

export default function Trade() {
  return (
    <>
      <header className="page-header trade-header">
        <h1>Trade</h1>
        <p>Saved Path of Exile 2 trade searches.</p>
        <div className="ornament" aria-hidden="true">
          <span />◆<span />
        </div>
      </header>
      <div className="groups">
        {TRADE_GROUPS.map((group) => {
          const columns = RARITY_ORDER.map((r) => ({
            rarity: r,
            searches: group.searches.filter((s) => s.rarity === r),
          })).filter((c) => c.searches.length > 0);
          return (
            <section key={group.title} className="group">
              <h2 className="group-title">
                {group.icon && <img className="group-icon" src={group.icon} alt="" />}
                <span className="group-name">{group.title}</span>
                <span className="group-count">{group.searches.length}</span>
              </h2>
              <div className="rarity-columns">
                {columns.map((col) => (
                  <div key={col.rarity} className={`rarity-column col-${col.rarity}`}>
                    <h3 className="column-title">
                      <span className="column-gem" aria-hidden="true" />
                      {col.rarity}
                      <span className="column-count">{col.searches.length}</span>
                    </h3>
                    <ul className="search-list">
                      {col.searches.map((s, i) => (
                        <SearchRow key={i} search={s} />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
