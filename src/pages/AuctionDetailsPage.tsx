import { FormEvent, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { apiFetch } from "../api/http";
import { getUser } from "../api/authStorage";
import type { AuctionDetails } from "../api/types";

export default function AuctionDetailsPage() {
  const { id } = useParams();
  const auctionId = Number(id);

  const user = getUser();
  const viewerUserId = user?.userId;

  const [data, setData] = useState<AuctionDetails | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [amount, setAmount] = useState<number>(0);
  const [bidError, setBidError] = useState<string | null>(null);
  const [placing, setPlacing] = useState(false);

  const minBid = useMemo(() => {
    if (!data) return 0;
    return (data.highestBid ?? data.price) + 1;
  }, [data]);

  async function load() {
    setError(null);
    try {
      const qs = viewerUserId ? `?viewerUserId=${viewerUserId}` : "";
      const a = await apiFetch<AuctionDetails>(`/auctions/${auctionId}${qs}`);
      setData(a);
      setAmount((a.highestBid ?? a.price) + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Okänt fel");
    }
  }

  async function placeBid(e: FormEvent) {
    e.preventDefault();

    if (!viewerUserId) {
      setBidError("Du måste vara inloggad för att lägga bud.");
      return;
    }
    if (!data?.canBid) {
      setBidError("Du kan inte lägga bud på denna auktion.");
      return;
    }
    if (amount < minBid) {
      setBidError(`Budet måste vara minst ${minBid}.`);
      return;
    }

    setBidError(null);
    setPlacing(true);
    try {
      await apiFetch("/bids", {
        method: "POST",
        body: JSON.stringify({ auctionId, userId: viewerUserId, amount }),
      });
      await load();
    } catch (err) {
      setBidError(err instanceof Error ? err.message : "Okänt fel");
    } finally {
      setPlacing(false);
    }
  }

  useEffect(() => {
    if (!Number.isFinite(auctionId)) return;
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auctionId]);

  return (
    <Layout>
      <div className="container">
        <div className="panel">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              alignItems: "center",
              flexWrap: "wrap",
              marginBottom: 10,
            }}
          >
            <h2 className="sectionTitle" style={{ marginBottom: 0 }}>
              {data?.title ?? "Auktion"}
            </h2>

            <Link className="btn" to="/auctions">
              ← Tillbaka
            </Link>
          </div>

          {error && <div className="error">{error}</div>}
          {!error && !data && <div style={{ color: "#374151", fontWeight: 800 }}>Laddar…</div>}

          {data && (
            <>
              {/* Info-kort */}
              <div className="card" style={{ marginTop: 14 }}>
                <div className="meta">
                  <div>
                    <strong>Status:</strong> {data.isOpen ? "Öppen" : "Stängd"}
                  </div>
                  <div>
                    <strong>Slutar:</strong> {new Date(data.endDate).toLocaleString()}
                  </div>
                  <div>
                    <strong>Säljare:</strong> {data.createdByName}
                  </div>
                </div>

                <p className="price" style={{ marginTop: 10 }}>
                  Utgångspris: {data.price} kr
                </p>

                <div className="meta">
                  <div>
                    <strong>Högsta bud:</strong> {data.highestBid ?? "-"} kr
                  </div>
                </div>

                {data.description && (
                  <p className="cardDesc" style={{ marginTop: 12 }}>
                    {data.description}
                  </p>
                )}
              </div>

              {/* Bud-formulär */}
              <div className="card" style={{ marginTop: 16 }}>
                <h3 className="cardTitle" style={{ marginBottom: 10 }}>
                  Lägg bud
                </h3>

                {data.canBid ? (
                  <form onSubmit={placeBid}>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "260px 1fr",
                        gap: 12,
                        alignItems: "center",
                      }}
                    >
                      <input
                        className="input"
                        type="number"
                        value={amount}
                        min={minBid}
                        onChange={(e) => setAmount(Number(e.target.value))}
                      />

                      <button className="btn btnPrimary" type="submit" disabled={placing}>
                        {placing ? "Lägger bud…" : `Lägg bud (minst ${minBid} kr)`}
                      </button>
                    </div>

                    {bidError && <div className="error">{bidError}</div>}
                  </form>
                ) : (
                  <div style={{ color: "#374151", fontWeight: 800 }}>
                    Du kan inte lägga bud (inte inloggad, auktionen är stängd, eller så är du
                    ägaren).
                  </div>
                )}
              </div>

              {/* Budhistorik */}
              <div style={{ marginTop: 18 }}>
                <h3 className="cardTitle" style={{ marginBottom: 10 }}>
                  Budhistorik
                </h3>

                {data.bids.length === 0 && (
                  <div style={{ color: "#374151", fontWeight: 800 }}>Inga bud ännu.</div>
                )}

                <div className="cardsGrid" style={{ marginTop: 0 }}>
                  {data.bids.map((b) => (
                    <div key={b.id} className="card">
                      <h4 className="cardTitle" style={{ marginBottom: 8 }}>
                        {b.amount} kr
                      </h4>
                      <div className="meta">
                        <div>
                          <strong>Av:</strong> {b.userName}
                        </div>
                        <div>
                          <strong>Tid:</strong> {new Date(b.placedAt).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}