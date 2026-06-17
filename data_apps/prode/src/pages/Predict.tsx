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

type Edit = { home: string; away: string };

export default function Predict() {
  const players = useQuestionRows(schema.questions.players.id);
  const upcoming = useQuestionRows(schema.questions.upcomingMatches.id);
  const preds = useQuestionRows(schema.questions.allPredictions.id);
  const action = useAction(schema.models.predictions.actions.upsertPrediction.id);

  const [userId, setUserId] = useState<number>(6); // nacho (admin)
  const [edits, setEdits] = useState<Record<number, Edit>>({});
  const [savingId, setSavingId] = useState<number | null>(null);
  const [flash, setFlash] = useState<{ id: number; ok: boolean; msg?: string } | null>(null);

  // existing predictions for the selected user, keyed by match
  const mine = useMemo(() => {
    const m = new Map<number, { home: number; away: number }>();
    for (const r of preds.rows) {
      if (num(r.user_id) === userId) {
        m.set(num(r.match_id), { home: int(r.home_goals), away: int(r.away_goals) });
      }
    }
    return m;
  }, [preds.rows, userId]);

  // seed the editable inputs from existing predictions whenever user/data changes
  useEffect(() => {
    const next: Record<number, Edit> = {};
    for (const f of upcoming.rows) {
      const mid = num(f.match_id);
      const ex = mine.get(mid);
      next[mid] = { home: ex ? String(ex.home) : "", away: ex ? String(ex.away) : "" };
    }
    setEdits(next);
    setFlash(null);
  }, [upcoming.rows, mine]);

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
    setFlash(null);
    try {
      await action.execute({
        user_id: userId,
        match_id: mid,
        home_goals: Number(e.home),
        away_goals: Number(e.away),
      });
      await preds.refetch();
      setFlash({ id: mid, ok: true });
    } catch (err) {
      const msg = (err as { data?: { message?: string } })?.data?.message ?? String(err);
      setFlash({ id: mid, ok: false, msg });
    } finally {
      setSavingId(null);
    }
  }

  if (upcoming.isLoading || players.isLoading) {
    return <Spinner label="Loading matches…" />;
  }
  if (upcoming.error) {
    return <ErrorBox error={upcoming.error} />;
  }

  const userName = str(players.rows.find((p) => num(p.user_id) === userId)?.user_name) || `Player ${userId}`;

  return (
    <Panel
      title="🔮 Make your predictions"
      right={
        <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: C.sub }}>
          Predicting as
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
        </label>
      }
    >
      <p style={{ marginTop: 0, color: C.sub, fontSize: 13 }}>
        Enter a scoreline for any upcoming match, <strong style={{ color: C.ink }}>{userName}</strong>. Saving writes
        through the Metabase <em>Upsert Prediction</em> action (insert-or-update).
      </p>

      <div style={{ display: "grid", gap: 10 }}>
        {upcoming.rows.map((f) => {
          const mid = num(f.match_id);
          const e = edits[mid] ?? { home: "", away: "" };
          const existing = mine.has(mid);
          const saving = savingId === mid;
          const showFlash = flash?.id === mid;
          return (
            <div
              key={mid}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto 1fr auto",
                alignItems: "center",
                gap: 12,
                padding: "10px 14px",
                border: `1px solid ${showFlash ? (flash!.ok ? C.pitch : "#f0a8a8") : C.line}`,
                borderRadius: 12,
                background: "#fff",
              }}
            >
              <div style={{ justifySelf: "end", textAlign: "right" }}>
                <TeamBadge name={str(f.home_name)} flag={str(f.home_flag)} />
                <div style={{ fontSize: 11, color: C.sub, marginTop: 2 }}>
                  {stageLabel(f.stage)} · {kickoffLabel(f.kickoff_at)}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <ScoreInput value={e.home} onChange={(v) => setScore(mid, "home", v)} />
                <span style={{ color: C.sub, fontWeight: 700 }}>–</span>
                <ScoreInput value={e.away} onChange={(v) => setScore(mid, "away", v)} />
              </div>

              <div style={{ justifySelf: "start" }}>
                <TeamBadge name={str(f.away_name)} flag={str(f.away_flag)} />
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8, justifySelf: "end" }}>
                {showFlash && flash!.ok && <span style={{ color: C.pitch, fontSize: 13 }}>✓ saved</span>}
                <button
                  onClick={() => save(mid)}
                  disabled={saving || e.home === "" || e.away === ""}
                  style={{
                    border: "none",
                    cursor: saving ? "default" : "pointer",
                    padding: "8px 14px",
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#fff",
                    background: e.home === "" || e.away === "" ? "#9bb6ab" : C.pitch,
                    opacity: saving ? 0.7 : 1,
                  }}
                >
                  {saving ? "Saving…" : existing ? "Update" : "Save"}
                </button>
              </div>

              {showFlash && !flash!.ok && (
                <div style={{ gridColumn: "1 / -1" }}>
                  <ErrorBox error={{ data: { message: flash!.msg } }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function ScoreInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <input
      inputMode="numeric"
      value={value}
      placeholder="–"
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: 40,
        height: 40,
        textAlign: "center",
        fontSize: 18,
        fontWeight: 700,
        color: C.ink,
        border: `1px solid ${C.line}`,
        borderRadius: 8,
      }}
    />
  );
}
