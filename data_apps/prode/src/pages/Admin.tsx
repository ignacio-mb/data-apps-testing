import { useEffect, useMemo, useState } from "react";
import { useAction } from "@metabase/embedding-sdk-react";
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

type Q = ReturnType<typeof useQuestionRows>;

export default function Admin() {
  // Shared queries lifted here so both panels read them once and a write in
  // either panel refreshes the standings everywhere (SDK dedup guidance).
  const settings = useQuestionRows(schema.questions.settings.id);
  const leaderboard = useQuestionRows(schema.questions.leaderboard.id);
  return (
    <div style={{ display: "grid", gap: 18 }}>
      <ScoringPanel settings={settings} leaderboard={leaderboard} />
      <PredictionsPanel settings={settings} leaderboard={leaderboard} />
    </div>
  );
}

// ── 1. Scoring rules editor ─────────────────────────────────────────────────
function ScoringPanel({ settings, leaderboard }: { settings: Q; leaderboard: Q }) {
  const action = useAction(schema.models.appSettings.actions.updateScoring.id);
  const [exact, setExact] = useState("3");
  const [outcome, setOutcome] = useState("1");
  const [wrong, setWrong] = useState("0");
  const [saving, setSaving] = useState(false);
  const [flash, setFlash] = useState<{ ok: boolean; msg?: string } | null>(null);

  const cfg = settings.rows[0];
  useEffect(() => {
    if (cfg) {
      setExact(String(int(cfg.exact_points)));
      setOutcome(String(int(cfg.outcome_points)));
      setWrong(String(int(cfg.wrong_points)));
    }
  }, [cfg]);

  async function apply() {
    setSaving(true);
    setFlash(null);
    try {
      await action.execute({
        exact_points: Number(exact),
        outcome_points: Number(outcome),
        wrong_points: Number(wrong),
      });
      await Promise.all([settings.refetch(), leaderboard.refetch()]);
      setFlash({ ok: true });
    } catch (err) {
      setFlash({ ok: false, msg: (err as { data?: { message?: string } })?.data?.message ?? String(err) });
    } finally {
      setSaving(false);
    }
  }

  const Field = ({ label, value, set }: { label: string; value: string; set: (v: string) => void }) => (
    <label style={{ display: "grid", gap: 4, fontSize: 12, color: C.sub }}>
      {label}
      <input
        inputMode="numeric"
        value={value}
        onChange={(e) => set(e.target.value.replace(/[^0-9]/g, "").slice(0, 2))}
        style={{
          width: 64,
          height: 40,
          textAlign: "center",
          fontSize: 18,
          fontWeight: 700,
          color: C.ink,
          border: `1px solid ${C.line}`,
          borderRadius: 8,
        }}
      />
    </label>
  );

  return (
    <Panel title="⚙️ Scoring rules">
      <p style={{ marginTop: 0, color: C.sub, fontSize: 13 }}>
        Points awarded per prediction. Saving writes through the <em>Update Scoring</em> action and the standings
        recompute live.
      </p>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-end", flexWrap: "wrap" }}>
        <Field label="Exact score" value={exact} set={setExact} />
        <Field label="Correct result" value={outcome} set={setOutcome} />
        <Field label="Wrong" value={wrong} set={setWrong} />
        <button
          onClick={apply}
          disabled={saving}
          style={{
            border: "none",
            cursor: saving ? "default" : "pointer",
            padding: "10px 18px",
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 600,
            color: "#fff",
            background: C.pitch,
            opacity: saving ? 0.7 : 1,
            height: 40,
          }}
        >
          {saving ? "Applying…" : "Apply scoring"}
        </button>
        {flash?.ok && <span style={{ color: C.pitch, fontSize: 13 }}>✓ standings updated</span>}
      </div>
      {flash && !flash.ok && (
        <div style={{ marginTop: 10 }}>
          <ErrorBox error={{ data: { message: flash.msg } }} />
        </div>
      )}

      <div style={{ marginTop: 16, borderTop: `1px solid ${C.line}`, paddingTop: 14 }}>
        <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 0.6, color: C.sub, marginBottom: 8 }}>
          Live standings
        </div>
        {leaderboard.isLoading ? (
          <Spinner />
        ) : (
          <div style={{ display: "grid", gap: 4 }}>
            {leaderboard.rows.map((r, i) => (
              <div
                key={str(r.user_id) || i}
                style={{ display: "flex", justifyContent: "space-between", fontSize: 14, padding: "4px 2px" }}
              >
                <span>
                  <span style={{ color: C.sub, marginRight: 8 }}>{num(r.rank) || i + 1}</span>
                  {str(r.user_name)}
                </span>
                <span style={{ fontWeight: 700, color: C.pitch }}>{num(r.total_points)} pts</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Panel>
  );
}

// ── 2. Edit any user's predictions ──────────────────────────────────────────
function pointsFor(pred: { home: number; away: number } | undefined, m: Row, s: { e: number; o: number; w: number }) {
  if (!pred || !m.is_finished) {
    return null;
  }
  const mh = int(m.home_score);
  const ma = int(m.away_score);
  if (pred.home === mh && pred.away === ma) {
    return s.e;
  }
  if (Math.sign(pred.home - pred.away) === Math.sign(mh - ma)) {
    return s.o;
  }
  return s.w;
}

function PredictionsPanel({ settings, leaderboard }: { settings: Q; leaderboard: Q }) {
  const players = useQuestionRows(schema.questions.players.id);
  const matches = useQuestionRows(schema.questions.allMatches.id);
  const preds = useQuestionRows(schema.questions.allPredictions.id);
  const upsert = useAction(schema.models.predictions.actions.upsertPrediction.id);

  const [userId, setUserId] = useState<number>(6);
  const [scope, setScope] = useState<"finished" | "upcoming">("finished");
  const [edits, setEdits] = useState<Record<number, { home: string; away: string }>>({});
  const [savingId, setSavingId] = useState<number | null>(null);

  const s = settings.rows[0];
  const pts = { e: int(s?.exact_points ?? 3), o: int(s?.outcome_points ?? 1), w: int(s?.wrong_points ?? 0) };

  const mine = useMemo(() => {
    const m = new Map<number, { home: number; away: number }>();
    for (const r of preds.rows) {
      if (num(r.user_id) === userId) {
        m.set(num(r.match_id), { home: int(r.home_goals), away: int(r.away_goals) });
      }
    }
    return m;
  }, [preds.rows, userId]);

  const shown = matches.rows.filter((m) => (scope === "finished" ? m.is_finished : m.is_open));

  useEffect(() => {
    const next: Record<number, { home: string; away: string }> = {};
    for (const m of shown) {
      const mid = num(m.match_id);
      const ex = mine.get(mid);
      next[mid] = { home: ex ? String(ex.home) : "", away: ex ? String(ex.away) : "" };
    }
    setEdits(next);
  }, [matches.rows, mine, scope]);

  function setScore(mid: number, side: "home" | "away", v: string) {
    const clean = v.replace(/[^0-9]/g, "").slice(0, 2);
    setEdits((e) => ({ ...e, [mid]: { ...(e[mid] ?? { home: "", away: "" }), [side]: clean } }));
  }

  async function save(mid: number) {
    const e = edits[mid];
    if (!e || e.home === "" || e.away === "") {
      return;
    }
    setSavingId(mid);
    try {
      await upsert.execute({ user_id: userId, match_id: mid, home_goals: Number(e.home), away_goals: Number(e.away) });
      await Promise.all([preds.refetch(), leaderboard.refetch()]);
    } finally {
      setSavingId(null);
    }
  }

  if (players.isLoading || matches.isLoading) {
    return <Spinner label="Loading…" />;
  }

  return (
    <Panel
      title="✏️ Edit predictions (any player)"
      right={
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <select
            value={userId}
            onChange={(e) => setUserId(Number(e.target.value))}
            style={{ padding: "8px 10px", borderRadius: 8, border: `1px solid ${C.line}`, fontSize: 13, color: C.ink }}
          >
            {players.rows.map((p) => (
              <option key={str(p.user_id)} value={num(p.user_id)}>
                {str(p.user_name)}
              </option>
            ))}
          </select>
          <div style={{ background: C.bg, borderRadius: 999, padding: 3, display: "flex" }}>
            {(["finished", "upcoming"] as const).map((sc) => (
              <button
                key={sc}
                onClick={() => setScope(sc)}
                style={{
                  border: "none",
                  cursor: "pointer",
                  padding: "8px 14px",
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 600,
                  textTransform: "capitalize",
                  background: scope === sc ? C.pitch : "transparent",
                  color: scope === sc ? "#fff" : C.sub,
                }}
              >
                {sc}
              </button>
            ))}
          </div>
        </div>
      }
    >
      <p style={{ marginTop: 0, color: C.sub, fontSize: 13 }}>
        Override any player's scoreline (admin — no kickoff lock). Editing a finished match re-scores the standings
        above instantly.
      </p>
      <div style={{ display: "grid", gap: 8, maxHeight: 520, overflowY: "auto" }}>
        {shown.map((m) => {
          const mid = num(m.match_id);
          const e = edits[mid] ?? { home: "", away: "" };
          const saving = savingId === mid;
          const finished = !!m.is_finished;
          const cur = mine.get(mid);
          const earned = finished ? pointsFor(cur, m, pts) : null;
          return (
            <div
              key={mid}
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0,1fr) auto minmax(0,1fr) auto",
                alignItems: "center",
                gap: 10,
                padding: "8px 12px",
                border: `1px solid ${C.line}`,
                borderRadius: 10,
                background: "#fff",
              }}
            >
              <div style={{ justifySelf: "end", textAlign: "right", minWidth: 0 }}>
                <TeamBadge name={str(m.home_name)} flag={str(m.home_flag)} size={15} />
                <div style={{ fontSize: 10, color: C.sub }}>
                  {stageLabel(m.stage)}
                  {finished
                    ? ` · result ${int(m.home_score)}–${int(m.away_score)}`
                    : ` · ${kickoffLabel(m.kickoff_at)}`}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <Mini value={e.home} onChange={(v) => setScore(mid, "home", v)} />
                <span style={{ color: C.sub }}>–</span>
                <Mini value={e.away} onChange={(v) => setScore(mid, "away", v)} />
              </div>
              <div style={{ justifySelf: "start", minWidth: 0 }}>
                <TeamBadge name={str(m.away_name)} flag={str(m.away_flag)} size={15} />
                {earned != null && (
                  <div style={{ fontSize: 10, color: earned > 0 ? C.pitch : C.sub }}>+{earned} pts</div>
                )}
              </div>
              <button
                onClick={() => save(mid)}
                disabled={saving || e.home === "" || e.away === ""}
                style={{
                  border: "none",
                  cursor: saving ? "default" : "pointer",
                  padding: "7px 12px",
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#fff",
                  background: e.home === "" || e.away === "" ? "#9bb6ab" : C.pitch,
                  opacity: saving ? 0.7 : 1,
                  justifySelf: "end",
                }}
              >
                {saving ? "…" : "Save"}
              </button>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function Mini({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <input
      inputMode="numeric"
      value={value}
      placeholder="–"
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: 34,
        height: 34,
        textAlign: "center",
        fontSize: 16,
        fontWeight: 700,
        color: C.ink,
        border: `1px solid ${C.line}`,
        borderRadius: 7,
      }}
    />
  );
}
