import { asset } from "../asset";
import SearchCard, { CopyButton } from "../components/SearchCard";
import { PRICES_CHECKED, SELL_GROUPS } from "../data/selling";

export default function Selling() {
  return (
    <>
      <header className="page-header trade-header">
        <h1>Selling</h1>
        <p>
          Waystones and tablets worth listing. Copy a regex into the stash search to find them. Prices are the cheapest
          listings as of {PRICES_CHECKED}; use Open to price-check before you list.
        </p>
        <div className="ornament" aria-hidden="true">
          <span />◆<span />
        </div>
      </header>

      <div className="farm-list">
        {SELL_GROUPS.map((g) => (
          <article key={g.title} className="farm-card">
            <header className="farm-head">
              <h2 className="farm-name sell-title">
                {g.icon && <img className="group-icon" src={asset(g.icon)} alt="" />}
                {g.title}
              </h2>
            </header>
            <p className="sell-intro">{g.intro}</p>

            <section className="farm-block">
              <h3 className="farm-label">
                Sweep regex
                <span className="farm-label-note">Highlights everything below at once</span>
              </h3>
              <div className="sell-sweep">
                <code>{g.sweep}</code>
                <CopyButton text={g.sweep} label="Copy regex" />
              </div>
            </section>

            <section className="farm-block">
              <h3 className="farm-label">
                What sells
                <span className="farm-label-note">Cheapest listing price</span>
              </h3>
              <ul className="search-list farm-searches">
                {g.searches.map((s) => (
                  <SearchCard key={s.label} search={s} />
                ))}
              </ul>
            </section>
          </article>
        ))}
      </div>
    </>
  );
}
