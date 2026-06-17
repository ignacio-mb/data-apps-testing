import { StaticQuestion } from "@metabase/embedding-sdk-react";
import schema from "../metabase.data";
import { C, ErrorBox, Panel, Spinner, Stat, num, str, useQuestionRows } from "../lib";

const MEDAL = ["🥇", "🥈", "🥉"];

export default function Overview() {
  const { rows, isLoading, error } = useQuestionRows(schema.questions.leaderboard.id);

  if (isLoading) {
    return <Spinner label="Loading standings…" />;
  }
  if (error) {
    return <ErrorBox error={error} />;
  }

  const leader = rows[0];
  const totalPlayers = rows.length;
  const totalPoints = rows.reduce((s, r) => s + num(r.total_points), 0);
  const scored = num(rows[0]?.predictions_scored);

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <Stat label="Leader" value={str(leader?.user_name) || "—"} accent />
        <Stat label="Top score" value={num(leader?.total_points)} />
        <Stat label="Players" value={totalPlayers} />
        <Stat label="Matches scored" value={scored} />
        <Stat label="Points awarded" value={totalPoints} />
      </div>

      <Panel
        title="🏆 Live standings"
        right={<span style={{ fontSize: 12, color: C.sub }}>exact 3 pts · correct result 1 pt</span>}
      >
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ textAlign: "left", color: C.sub, fontSize: 12, textTransform: "uppercase" }}>
                <th style={{ padding: "6px 8px" }}>#</th>
                <th style={{ padding: "6px 8px" }}>Player</th>
                <th style={{ padding: "6px 8px", textAlign: "right" }}>Points</th>
                <th style={{ padding: "6px 8px", textAlign: "right" }}>Exact</th>
                <th style={{ padding: "6px 8px", textAlign: "right" }}>Correct</th>
                <th style={{ padding: "6px 8px", textAlign: "right" }}>Accuracy</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const rank = num(r.rank) || i + 1;
                return (
                  <tr key={str(r.user_id) || i} style={{ borderTop: `1px solid ${C.line}` }}>
                    <td style={{ padding: "10px 8px", fontWeight: 700 }}>
                      {MEDAL[rank - 1] ?? rank}
                    </td>
                    <td style={{ padding: "10px 8px", fontWeight: 600, color: C.ink }}>
                      {str(r.user_name)}
                    </td>
                    <td style={{ padding: "10px 8px", textAlign: "right", fontWeight: 700, color: C.pitch }}>
                      {num(r.total_points)}
                    </td>
                    <td style={{ padding: "10px 8px", textAlign: "right" }}>{num(r.exact_hits)}</td>
                    <td style={{ padding: "10px 8px", textAlign: "right" }}>{num(r.correct_outcomes)}</td>
                    <td style={{ padding: "10px 8px", textAlign: "right", color: C.sub }}>
                      {r.outcome_accuracy_pct == null ? "—" : `${num(r.outcome_accuracy_pct)}%`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="📈 Points by stage">
        <StaticQuestion questionId={schema.questions.pointsByStage.id} height={340} />
      </Panel>
    </div>
  );
}
