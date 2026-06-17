import { useMemo, useState } from "react";
import schema from "../metabase.data";
import {
  C,
  ErrorBox,
  Panel,
  Row,
  Spinner,
  TeamBadge,
  int,
  kickoffLabel,
  num,
  stageLabel,
  str,
  useQuestionRows,
} from "../lib";

function stagesOf(rows: Row[]): string[] {
  const seen = new Map<string, number>();
  for (const r of rows) {
    const s = str(r.stage);
    if (s && !seen.has(s)) {
      seen.set(s, num(r.stage_order));
    }
  }
  return [...seen.entries()].sort((a, b) => a[1] - b[1]).map(([s]) => s);
}

function MatchCard({ r, played }: { r: Row; played: boolean }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center",
        gap: 12,
        padding: "12px 14px",
        border: `1px solid ${C.line}`,
        borderRadius: 12,
        background: "#fff",
      }}
    >
      <div style={{ justifySelf: "end", textAlign: "right" }}>
        <TeamBadge name={str(r.home_name)} flag={str(r.home_flag)} />
      </div>
      <div style={{ textAlign: "center", minWidth: 92 }}>
        {played ? (
          <div style={{ fontSize: 20, fontWeight: 800, color: C.ink }}>
            {int(r.home_score)}–{int(r.away_score)}
          </div>
        ) : (
          <div style={{ fontSize: 13, fontWeight: 700, color: C.pitch }}>vs</div>
        )}
        <div style={{ fontSize: 11, color: C.sub }}>{played ? "FT" : kickoffLabel(r.kickoff_at)}</div>
      </div>
      <div style={{ justifySelf: "start" }}>
        <TeamBadge name={str(r.away_name)} flag={str(r.away_flag)} />
      </div>
    </div>
  );
}

export default function Fixtures() {
  const [tab, setTab] = useState<"upcoming" | "results">("upcoming");
  const [stage, setStage] = useState<string>("all");

  const results = useQuestionRows(schema.questions.matchResults.id);
  const upcoming = useQuestionRows(schema.questions.upcomingMatches.id);
  const active = tab === "results" ? results : upcoming;

  const stages = useMemo(() => stagesOf(active.rows), [active.rows]);
  const filtered = stage === "all" ? active.rows : active.rows.filter((r) => str(r.stage) === stage);

  const TabBtn = ({ id, label }: { id: "upcoming" | "results"; label: string }) => (
    <button
      onClick={() => {
        setTab(id);
        setStage("all");
      }}
      style={{
        border: "none",
        cursor: "pointer",
        padding: "8px 16px",
        borderRadius: 999,
        fontSize: 14,
        fontWeight: 600,
        background: tab === id ? C.pitch : "transparent",
        color: tab === id ? "#fff" : C.sub,
      }}
    >
      {label}
    </button>
  );

  return (
    <Panel
      title="🗓️ Matches"
      right={
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ background: C.bg, borderRadius: 999, padding: 3, display: "flex" }}>
            <TabBtn id="upcoming" label="Upcoming" />
            <TabBtn id="results" label="Results" />
          </div>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            style={{ padding: "8px 10px", borderRadius: 8, border: `1px solid ${C.line}`, fontSize: 13, color: C.ink }}
          >
            <option value="all">All stages</option>
            {stages.map((s) => (
              <option key={s} value={s}>
                {stageLabel(s)}
              </option>
            ))}
          </select>
        </div>
      }
    >
      {active.isLoading ? (
        <Spinner />
      ) : active.error ? (
        <ErrorBox error={active.error} />
      ) : filtered.length === 0 ? (
        <div style={{ color: C.sub, fontSize: 14 }}>No matches.</div>
      ) : (
        <div style={{ display: "grid", gap: 10 }}>
          {filtered.map((r, i) => (
            <MatchCard key={str(r.match_id) || i} r={r} played={tab === "results"} />
          ))}
        </div>
      )}
    </Panel>
  );
}
