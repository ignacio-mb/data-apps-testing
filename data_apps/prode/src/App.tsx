import { DataAppLink, DataAppRouter, useDataAppLocation } from "@metabase/embedding-sdk-react/data-app";
import Admin from "./pages/Admin";
import Fixtures from "./pages/Fixtures";
import Overview from "./pages/Overview";
import Predict from "./pages/Predict";
import { C } from "./lib";

const NAV = [
  { to: "/", label: "Overview" },
  { to: "/fixtures", label: "Matches" },
  { to: "/predict", label: "Predict" },
  { to: "/admin", label: "Admin" },
];

function Header() {
  const { pathname } = useDataAppLocation();
  const active = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));
  return (
    <header style={{ background: C.pitch, color: "#fff" }}>
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "16px 16px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 24 }}>⚽</span>
          <div>
            <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: 0.2 }}>World Cup Prode</div>
            <div style={{ fontSize: 12, opacity: 0.85 }}>Predict every match · climb the leaderboard</div>
          </div>
        </div>
        <nav style={{ display: "flex", gap: 4, marginTop: 14 }}>
          {NAV.map((n) => (
            <DataAppLink
              key={n.to}
              to={n.to}
              style={{
                padding: "10px 16px",
                borderRadius: "8px 8px 0 0",
                fontSize: 14,
                fontWeight: 600,
                textDecoration: "none",
                color: active(n.to) ? C.ink : "#fff",
                background: active(n.to) ? C.bg : "transparent",
              }}
            >
              {n.label}
            </DataAppLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

function CurrentPage() {
  const { pathname } = useDataAppLocation();
  if (pathname === "/") {
    return <Overview />;
  }
  if (pathname.startsWith("/fixtures")) {
    return <Fixtures />;
  }
  if (pathname.startsWith("/predict")) {
    return <Predict />;
  }
  if (pathname.startsWith("/admin")) {
    return <Admin />;
  }
  return <div style={{ padding: 24, color: C.sub }}>Not found: {pathname}</div>;
}

export default function App() {
  return (
    <DataAppRouter>
      <div style={{ minHeight: "100%", background: C.bg, fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif" }}>
        <Header />
        <main style={{ maxWidth: 980, margin: "0 auto", padding: "20px 16px 48px" }}>
          <CurrentPage />
        </main>
      </div>
    </DataAppRouter>
  );
}
