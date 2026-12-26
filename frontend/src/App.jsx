import React, { useEffect, useState } from "react";
import {
  HeartHandshake,
  Menu,
  ArrowRight,
  Sparkles,
  MapPin,
  Search,
  Truck,
  CheckCircle2,
  LogOut,
} from "lucide-react";
import Home from "./pages/Home";
import Donate from "./pages/Donate";
import DonationCard from "./components/DonationCard";
import Account from "./components/Account";
import { api, connected, readLocal, writeLocal } from "./services/api";
import {
  listDonations,
  createDonation,
  advanceDonation,
  askAdvisor,
} from "./services/donations";
const nav = ["Home", "Explore", "Donate", "Track", "Advisor"];
export default function App() {
  const [page, setPage] = useState("Home"),
    [items, setItems] = useState([]),
    [filter, setFilter] = useState("All"),
    [search, setSearch] = useState(""),
    [account, setAccount] = useState(() =>
      connected && !sessionStorage.getItem("session")
        ? null
        : readLocal("feed-profile", null),
    ),
    [modal, setModal] = useState(false),
    [menu, setMenu] = useState(false),
    [message, setMessage] = useState(""),
    [question, setQuestion] = useState(""),
    [answer, setAnswer] = useState(null),
    [busy, setBusy] = useState(false);
  async function refresh() {
    try {
      setItems(await listDonations());
    } catch (e) {
      setMessage(e.message);
    }
  }
  useEffect(() => {
    refresh();
    if (connected) {
      const timer = setInterval(refresh, 15000);
      return () => clearInterval(timer);
    }
  }, []);
  function navigate(p) {
    setPage(p);
    setMenu(false);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function explore(query = "", category = "All") {
    setSearch(query);
    setFilter(category);
    navigate("Explore");
  }
  async function save(d) {
    try {
      if (new Date(d.expiresAt) <= new Date())
        throw Error("Choose a future pickup deadline.");
      await createDonation(d);
      await refresh();
      navigate("Explore");
      setMessage("Donation published.");
    } catch (e) {
      setMessage(e.message);
    }
  }
  async function step(id, status) {
    try {
      await advanceDonation(id, status);
      await refresh();
      setMessage("Pickup status updated.");
    } catch (e) {
      setMessage(e.message);
    }
  }
  const filtered = items.filter(
    (d) =>
      (filter === "All" || d.category === filter) &&
      [d.name, d.city, d.organization]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <header>
        <button className="brand" onClick={() => navigate("Home")}>
          <span className="logo">
            <HeartHandshake size={24} />
          </span>
          feed<span>forward</span>
          <i>.</i>
        </button>
        <button
          className="mobile-toggle"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle menu"
        >
          <Menu />
        </button>
        <nav className={menu ? "open" : ""}>
          {nav.map((p) => (
            <button
              key={p}
              className={page === p ? "active" : ""}
              onClick={() => navigate(p)}
            >
              {p === "Explore"
                ? "Find food"
                : p === "Track"
                  ? "Track pickups"
                  : p === "Advisor"
                    ? "AI advisor"
                    : p}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          {account ? (
            <button
              className="text-button"
              onClick={async () => {
                if (connected)
                  await api("/auth/logout", { method: "POST" }).catch(() => {});
                sessionStorage.removeItem("session");
                writeLocal("feed-profile", null);
                setAccount(null);
              }}
            >
              {account.name} <LogOut size={14} />
            </button>
          ) : (
            <button className="text-button" onClick={() => setModal(true)}>
              Sign in
            </button>
          )}
          <button className="primary" onClick={() => navigate("Donate")}>
            Give food <ArrowRight size={16} />
          </button>
        </div>
      </header>
      {message && (
        <div role="status" className="notification">
          {message}
          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}
      {page === "Home" ? (
        <Home navigate={navigate} onExplore={explore} />
      ) : page === "Donate" ? (
        <Donate onSubmit={save} />
      ) : page === "Explore" || page === "Track" ? (
        <section className="workspace">
          <p className="eyebrow">
            {page === "Explore" ? "FOOD AVAILABILITY" : "PICKUP WORKSPACE"}
          </p>
          <h1>
            {page === "Explore" ? "Find food near you." : "Follow every meal."}
          </h1>
          <p>
            {connected
              ? "Shared workspace • updates every 15 seconds"
              : "Local workspace • sample listings and changes are stored on this device."}
          </p>
          <div className="metrics">
            <div>
              <b>
                {
                  items.filter(
                    (d) =>
                      d.status === "AVAILABLE" &&
                      new Date(d.expiresAt) > new Date(),
                  ).length
                }
              </b>
              Available listings
            </div>
            <div>
              <b>
                {
                  items.filter((d) =>
                    ["CLAIMED", "COLLECTED"].includes(d.status),
                  ).length
                }
              </b>
              Active pickups
            </div>
            <div>
              <b>
                {items
                  .filter((d) => d.status === "DELIVERED")
                  .reduce((n, d) => n + d.servings, 0)}
              </b>
              Servings delivered
            </div>
          </div>
          {page === "Explore" && (
            <div className="filters">
              <label className="search">
                <Search size={18} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search food, organization or location"
                />
              </label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                {[
                  "All",
                  "Cooked meals",
                  "Bakery",
                  "Produce",
                  "Packaged food",
                ].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <button className="secondary" onClick={refresh}>
                Refresh
              </button>
            </div>
          )}
          {page === "Track" && (
            <div className="track-flow">
              <span>
                <CheckCircle2 /> Claimed
              </span>
              <span>
                <Truck /> Collected
              </span>
              <span>
                <HeartHandshake /> Delivered
              </span>
            </div>
          )}
          <div className="cards">
            {(page === "Track"
              ? items.filter((d) => d.status !== "AVAILABLE")
              : filtered
            ).map((d) => (
              <DonationCard
                key={d.id}
                d={d}
                onNext={step}
                role={account?.role}
                connected={connected}
              />
            ))}
          </div>
          {(page === "Track"
            ? items.filter((d) => d.status !== "AVAILABLE")
            : filtered
          ).length === 0 && (
            <div className="empty">
              <MapPin />
              <h3>No matching donations</h3>
              <button className="primary" onClick={() => navigate("Explore")}>
                Explore listings
              </button>
            </div>
          )}
        </section>
      ) : (
        <section className="workspace">
          <p className="eyebrow">
            <Sparkles size={15} /> FOOD RESCUE ADVISOR
          </p>
          <h1>Plan a better donation.</h1>
          <p>
            Get help with collection coordination, recipient matching and
            documentation. The advisor cannot certify food safety.
          </p>
          <div className="form-panel">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  setAnswer(await askAdvisor(question));
                } catch (e) {
                  setMessage(e.message);
                } finally {
                  setBusy(false);
                }
              }}
            >
              <label>
                Your question
                <textarea
                  required
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  rows="4"
                  maxLength="3000"
                  placeholder="How do I coordinate a pickup for 50 meals?"
                />
              </label>
              <button className="primary" disabled={busy}>
                {busy ? "Preparing response…" : "Get guidance"}{" "}
                <Sparkles size={17} />
              </button>
            </form>
            {answer && (
              <div className="advisor-result">
                <b>{answer.source}</b>
                <p>{answer.answer}</p>
              </div>
            )}
          </div>
        </section>
      )}
      <footer>
        <div className="brand">
          <HeartHandshake /> feedforward.
        </div>
        <p>Food belongs on a table, not in a bin.</p>
        <small>
          {connected
            ? "Connected workspace"
            : "Personal workspace • local data"}{" "}
          · Photography:{" "}
          <a href="https://www.pexels.com/" target="_blank" rel="noreferrer">
            Pexels
          </a>
        </small>
      </footer>
      {modal && (
        <Account
          roles={["DONOR", "NGO", "VOLUNTEER"]}
          onClose={() => setModal(false)}
          onSuccess={(a) => {
            setAccount(a);
            writeLocal("feed-profile", { name: a.name, role: a.role });
            setModal(false);
            setMessage("Welcome, " + a.name + "!");
          }}
        />
      )}
    </>
  );
}
