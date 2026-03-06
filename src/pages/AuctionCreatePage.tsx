import { FormEvent, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { apiFetch } from "../api/http";
import { getUser } from "../api/authStorage";

function IconTitle() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 6h16M4 12h10M4 18h14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconMoney() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 7h18v10H3V7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M7 10h.01M17 14h.01"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconClock() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 22a10 10 0 1 0-10-10 10 10 0 0 0 10 10Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M12 6v6l4 2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconNote() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 3h9l3 3v15H6V3Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9 11h6M9 15h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function AuctionCreatePage() {
  const nav = useNavigate();
  const user = getUser();

  const nowLocal = useMemo(() => {
    // "YYYY-MM-DDTHH:mm" för input type=datetime-local
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
      d.getHours()
    )}:${pad(d.getMinutes())}`;
  }, []);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number>(1);
  const [startDate, setStartDate] = useState(nowLocal);
  const [endDate, setEndDate] = useState(nowLocal);

  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const preview = useMemo(() => {
    const titleText = title.trim() || "Din auktions-titel";
    const descText = description.trim() || "Här kommer din beskrivning att synas…";
    const seller = user?.name || "Du";
    const start = startDate ? new Date(startDate) : null;
    const end = endDate ? new Date(endDate) : null;

    return {
      title: titleText,
      description: descText,
      price,
      seller,
      startText: start ? start.toLocaleString() : "-",
      endText: end ? end.toLocaleString() : "-",
    };
  }, [title, description, price, startDate, endDate, user?.name]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!user) {
      setError("Du måste vara inloggad för att skapa en auktion.");
      return;
    }
    if (!title.trim()) {
      setError("Titel måste fyllas i.");
      return;
    }
    if (price <= 0) {
      setError("Utgångspris måste vara större än 0.");
      return;
    }
    if (new Date(endDate) <= new Date(startDate)) {
      setError("Slutdatum måste vara efter startdatum.");
      return;
    }

    setSaving(true);
    try {
      await apiFetch("/auctions", {
        method: "POST",
        body: JSON.stringify({
          title,
          description,
          price,
          startDate: new Date(startDate).toISOString(),
          endDate: new Date(endDate).toISOString(),
          createdByUserId: user.userId,
        }),
      });

      nav("/auctions");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Okänt fel");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Layout>
      <div className="container">
        <div className="panel">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <h2 className="sectionTitle" style={{ marginBottom: 0 }}>
              Skapa auktion
            </h2>

            <Link className="btn" to="/auctions">
              ← Tillbaka
            </Link>
          </div>

          <div className="createGrid">
            {/* Form */}
            <div className="card">
              <h3 className="cardTitle">Information</h3>

              <form onSubmit={onSubmit} className="createForm">
                <label className="createLabel">
                  <span className="createLabelText">
                    <IconTitle /> Titel
                  </span>
                  <input
                    className="input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex: iPhone 15 Pro"
                  />
                </label>

                <label className="createLabel">
                  <span className="createLabelText">
                    <IconNote /> Beskrivning
                  </span>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={5}
                    placeholder="Beskriv varan..."
                    className="createTextarea"
                  />
                </label>

                <label className="createLabel">
                  <span className="createLabelText">
                    <IconMoney /> Utgångspris (kr)
                  </span>
                  <input
                    className="input"
                    type="number"
                    min={1}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                  />
                </label>

                <div className="createDates">
                  <label className="createLabel">
                    <span className="createLabelText">
                      <IconClock /> Startar
                    </span>
                    <input
                      className="input"
                      type="datetime-local"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                    />
                  </label>

                  <label className="createLabel">
                    <span className="createLabelText">
                      <IconClock /> Slutar
                    </span>
                    <input
                      className="input"
                      type="datetime-local"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                    />
                  </label>
                </div>

                {error && <div className="error">{error}</div>}

                <div className="createActions">
                  <button className="btn" type="button" onClick={() => nav("/auctions")}>
                    Avbryt
                  </button>
                  <button className="btn btnPrimary" type="submit" disabled={saving}>
                    {saving ? "Skapar..." : "Skapa auktion"}
                  </button>
                </div>
              </form>
            </div>

            {/* Live preview */}
            <div className="card">
              <h3 className="cardTitle">Förhandsvisning</h3>

              <div className="previewCard">
                <div className="previewTitle">{preview.title}</div>
                <div className="previewDesc">{preview.description}</div>

                <div className="previewMeta">
                  <div>
                    <span className="previewLabel">Utgångspris:</span>{" "}
                    <span className="previewPrice">{preview.price} kr</span>
                  </div>
                  <div>
                    <span className="previewLabel">Säljare:</span> {preview.seller}
                  </div>
                  <div>
                    <span className="previewLabel">Startar:</span> {preview.startText}
                  </div>
                  <div>
                    <span className="previewLabel">Slutar:</span> {preview.endText}
                  </div>
                </div>

                <button className="btn btnPrimary" style={{ width: "100%" }} type="button">
                  Visa detaljer →
                </button>
              </div>

              <div className="meta" style={{ marginBottom: 0, marginTop: 12 }}>
                <div>
                  <strong>Tips:</strong> Detta är bara en preview, auktionen sparas först när
                  du klickar “Skapa auktion”.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}