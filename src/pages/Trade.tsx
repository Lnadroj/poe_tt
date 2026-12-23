import { asset } from "../asset";
import SearchCard from "../components/SearchCard";
import { TRADE_GROUPS, type Rarity } from "../data/tradeSearches";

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
                {group.icon && <img className="group-icon" src={asset(group.icon)} alt="" />}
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
                        <SearchCard key={i} search={s} />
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
