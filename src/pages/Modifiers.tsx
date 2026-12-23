import { asset } from "../asset";
import { MODIFIER_CATEGORIES, MODIFIERS_HOME, MODIFIERS_HOME_ICON, iconFor } from "../data/modifierLinks";

const ExternalIcon = () => (
  <svg className="ext-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

export default function Modifiers() {
  return (
    <>
      <header className="page-header">
        <h1>Modifiers</h1>
        <p>Item modifiers on poe2db. Every link opens in a new tab.</p>
      </header>

      <a className="hero-link" href={MODIFIERS_HOME} target="_blank" rel="noopener noreferrer">
        <img className="hero-icon" src={asset(MODIFIERS_HOME_ICON)} alt="" />
        <div className="hero-text">
          <div className="hero-title">All modifiers</div>
          <div className="hero-sub">poe2db.tw/us/Modifiers</div>
        </div>
        <ExternalIcon />
      </a>

      <div className="link-sections">
        {MODIFIER_CATEGORIES.map((cat) => (
          <section key={cat.title} className="link-section">
            <h2 className="link-section-title">{cat.title}</h2>
            <div className="link-grid">
              {cat.links.map((l) => (
                <a key={l.url} className="link-tile" href={l.url} target="_blank" rel="noopener noreferrer">
                  <img className="tile-icon" src={asset(iconFor(l.url))} alt="" loading="lazy" />
                  <span className="tile-name">{l.name}</span>
                  <ExternalIcon />
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
