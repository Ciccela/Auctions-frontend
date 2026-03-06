import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { apiFetch } from "../api/http";
import type { AuctionListItem } from "../api/types";

export default function AuctionsPage() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<AuctionListItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function load(title: string) {
    setError(null);
    try {
      const data = await apiFetch<AuctionListItem[]>(
        `/auctions/search?title=${encodeURIComponent(title)}`
      );
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Okänt fel");
    }
  }

  useEffect(() => {
    load("");
  }, []);

  const latest = useMemo(() => items.slice(0, 6), [items]);

  return (
    <Layout>
      <div className="container">
        {/* HERO */}
        <section className="hero">
          <div className="heroBg" />

          <div className="heroContent">
            <div className="heroLeft">
              <div className="heroKicker">Auktionssajt</div>
              <h1 className="heroTitle">Hitta fynd bland öppna auktioner</h1>
              <p className="heroText">
                Sök efter produkter, lägg bud och skapa egna auktioner på några sekunder.
              </p>

              <div className="heroActions">
                <button className="btn btnPrimary" onClick={() => load(query)}>
                  Sök
                </button>
                <button
                  className="btn"
                  onClick={() => {
                    setQuery("");
                    load("");
                  }}
                >
                  Visa alla
                </button>

                <Link className="btn btnPrimary" to="/auctions/new">
                  Skapa auktion
                </Link>
              </div>

              <div className="heroSearch">
                <input
                  className="input"
                  placeholder="Sök på titel..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button className="btn btnPrimary" onClick={() => load(query)}>
                  Sök
                </button>
              </div>

              {error && <div className="error">{error}</div>}
            </div>

            <div className="heroRight">
              <div className="heroCard">
                <div className="heroCardTitle">Populärt just nu</div>
                <div className="heroChips">
                  <button
                    className="chip"
                    onClick={() => {
                      setQuery("iphone");
                      load("iphone");
                    }}
                  >
                    iPhone
                  </button>
                  <button
                    className="chip"
                    onClick={() => {
                      setQuery("soffa");
                      load("soffa");
                    }}
                  >
                    Soffa
                  </button>
                  <button
                    className="chip"
                    onClick={() => {
                      setQuery("klocka");
                      load("klocka");
                    }}
                  >
                    Klocka
                  </button>
                </div>
                <div className="heroHint">
                  Tips: klicka på en kategori för att filtrera snabbt.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LATEST */}
        <div className="panel" style={{ marginTop: 18 }}>
          <h2 className="sectionTitle">Senaste auktionerna</h2>

          <div className="mediaGrid">
            {latest.map((a) => (
              <article key={a.id} className="mediaCard">
                <div className="mediaBody">
                  <h3 className="mediaTitle">{a.title}</h3>

                  <div className="mediaMeta">
                    <div>
                      <span className="mediaLabel">Utgångspris:</span>{" "}
                      <span className="mediaPrice">{a.price} kr</span>
                    </div>
                    <div>
                      <span className="mediaLabel">Slutar:</span>{" "}
                      {new Date(a.endDate).toLocaleDateString()}
                    </div>
                    <div>
                      <span className="mediaLabel">Säljare:</span> {a.createdByName}
                    </div>
                  </div>

                  <Link className="btn btnPrimary mediaBtn" to={`/auctions/${a.id}`}>
                    Visa detaljer →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {items.length > latest.length && (
            <>
              <h2 className="sectionTitle" style={{ marginTop: 22 }}>
                Alla resultat
              </h2>

              <div className="cardsGrid" style={{ marginTop: 12 }}>
                {items.map((a) => (
                  <div key={a.id} className="card">
                    <h3 className="cardTitle">{a.title}</h3>
                    <p className="price">Utgångspris: {a.price} kr</p>
                    <div className="meta">
                      <div>Slutar: {new Date(a.endDate).toLocaleString()}</div>
                      <div>Säljare: {a.createdByName}</div>
                    </div>
                    <Link className="btn btnPrimary" to={`/auctions/${a.id}`}>
                      Visa detaljer →
                    </Link>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}