import { Link, NavLink, useNavigate } from "react-router-dom";
import { clearUser, getUser } from "../api/authStorage";

function GavelIcon() {
  return (
    <svg
      className="brandIcon"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14.5 5.5 18.5 9.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10.2 9.8 14.2 5.8a1.4 1.4 0 0 1 2 0l2 2a1.4 1.4 0 0 1 0 2l-4 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 20.5 11 13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M2.5 21.5h8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 21a8 8 0 0 0-16 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 13a5 5 0 1 0-5-5 5 5 0 0 0 5 5Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function Navbar() {
  const nav = useNavigate();
  const user = getUser();

  function logout() {
    clearUser();
    nav("/");
  }

  const navLinkStyle = ({ isActive }: { isActive: boolean }) => ({
    textDecoration: "none",
    fontWeight: 900,
    padding: "8px 12px",
    borderRadius: 10,
    border: isActive ? "1px solid rgba(0,0,0,.12)" : "1px solid transparent",
    background: isActive ? "linear-gradient(180deg, #2f5fbf, #254fa1)" : "transparent",
    ...(isActive ? { color: "white" } : { color: "#2b2f3b" }),
  });

  return (
    <div className="navbar">
      <div className="navbarInner">
        <Link to="/auctions" className="brand">
          Auktionssajt <GavelIcon />
        </Link>

        <div className="navRight">
          <NavLink to="/auctions" style={navLinkStyle}>
            Auktioner
          </NavLink>

          <NavLink to="/auctions/new" style={navLinkStyle}>
            Skapa auktion
          </NavLink>

          <span className="navUser">
            <UserIcon />
            {user ? user.name : ""}
          </span>

          <button className="btn btnDanger" onClick={logout} disabled={!user}>
            Logga ut
          </button>
        </div>
      </div>
    </div>
  );
}