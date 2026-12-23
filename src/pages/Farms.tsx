import { asset } from "../asset";
import SearchCard, { CopyButton } from "../components/SearchCard";
import { FARMS, type Farm } from "../data/farms";

function FarmCard({ farm }: { farm: Farm }) {
  const has = (xs?: unknown[]) => xs && xs.length > 0;
  return (
    <article className="farm-card">
      <header className="farm-head">
        <div>
          <h2 className="farm-name">{farm.name}</h2>
          {farm.subtitle && <div className="farm-sub">{farm.subtitle}</div>}
        </div>
        {has(farm.tags) && (
          <div className="tags">
            {farm.tags!.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="farm-columns">
        <div>
          {has(farm.setup) && (
            <section className="farm-block">
              <h3 className="farm-label">Setup</h3>
              <dl className="farm-setup">
                {farm.setup!.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
        {has(farm.steps) && (
          <section className="farm-block">
            <h3 className="farm-label">How to run</h3>
            <ol className="farm-steps">
              {farm.steps!.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </section>
        )}
      </div>

      {has(farm.images) && (
        <section className="farm-block">
          <h3 className="farm-label">Trees</h3>
          <div className="farm-images">
            {farm.images!.map((img) => (
              // Opens the full-size picture in a new tab.
              <a key={img.src} className="farm-image" href={asset(img.src)} target="_blank" rel="noopener noreferrer">
                <img src={asset(img.src)} alt={img.caption} loading="lazy" />
                <span>{img.caption}</span>
              </a>
            ))}
          </div>
        </section>
      )}

      {has(farm.searches) && (
        <section className="farm-block">
          <h3 className="farm-label">Buy on trade</h3>
          <ul className="search-list farm-searches">
            {farm.searches!.map((s, i) => (
              <SearchCard key={i} search={s} />
            ))}
          </ul>
        </section>
      )}

      {farm.searchRows?.map((row) => (
        <section className="farm-block" key={row.title}>
          <h3 className="farm-label">
            {row.title}
            {row.note && <span className="farm-label-note">{row.note}</span>}
          </h3>
          <ul className="search-list farm-searches">
            {row.searches.map((s, i) => (
              <SearchCard key={i} search={s} />
            ))}
          </ul>
        </section>
      ))}

      {has(farm.regex) && (
        <section className="farm-block">
          <h3 className="farm-label">
            Stash regex
            <span className="farm-label-note">Paste into the stash search box</span>
          </h3>
          <ul className="farm-regex">
            {farm.regex!.map((r) => (
              <li key={r.label}>
                <div className="farm-regex-label">{r.label}</div>
                <code>{r.value}</code>
                <CopyButton text={r.value} />
                {r.note && <div className="farm-regex-note">{r.note}</div>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {has(farm.links) && (
        <div className="farm-links">
          {farm.links!.map((l) => (
            <a key={l.url} className="btn btn-ghost" href={l.url} target="_blank" rel="noopener noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export default function Farms() {
  return (
    <>
      <header className="page-header trade-header">
        <h1>Farms</h1>
        <p>Farming strategies and what they pay out.</p>
        <div className="ornament" aria-hidden="true">
          <span />◆<span />
        </div>
      </header>

      {FARMS.length === 0 ? (
        <section className="card empty">
          <p>No farms yet. Add one in src/data/farms.ts.</p>
        </section>
      ) : (
        <div className="farm-list">
          {FARMS.map((f) => (
            <FarmCard key={f.name} farm={f} />
          ))}
        </div>
      )}
    </>
  );
}
