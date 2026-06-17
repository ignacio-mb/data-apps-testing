import { useMemo } from "react";
import { useMetabaseQuery } from "@metabase/embedding-sdk-react/data-app";

// ---- data access -----------------------------------------------------------
// Read a saved question's rows as plain objects keyed by Metabase column name.
// (Untyped questionId queries return rows as positional arrays + a columns list.)
export type Row = Record<string, unknown>;
type RawData = { columns: { name: string }[]; rows: unknown[][] } | null;

export function useQuestionRows(questionId: number) {
  const { data, isLoading, error, refetch } = useMetabaseQuery({ questionId });
  const rows = useMemo<Row[]>(() => {
    const d = data as unknown as Record<string, unknown> | null;
    if (!d) {
      return [];
    }
    // Columns + rows can live at the top level or under `data` (cols/rows).
    const inner = (d.data as Record<string, unknown> | undefined) ?? d;
    const colsRaw = (inner.columns ?? inner.cols ?? d.columns ?? d.cols ?? []) as Array<
      { name?: string } | string
    >;
    const cols = colsRaw.map((c) => (typeof c === "string" ? c : (c.name ?? "")));
    const rawRows = (inner.rows ?? d.rows ?? []) as unknown[];
    return rawRows.map((r) => {
      if (Array.isArray(r)) {
        const o: Row = {};
        cols.forEach((c, i) => {
          o[c] = (r as unknown[])[i];
        });
        return o;
      }
      return r as Row; // already keyed by column name
    });
  }, [data]);
  return { rows, isLoading, error, refetch };
}

// ---- value helpers ---------------------------------------------------------
export const str = (v: unknown): string => (v == null ? "" : String(v));
export const num = (v: unknown): number => (v == null ? 0 : Number(v));
export const int = (v: unknown): number => Math.trunc(num(v));

export function kickoffLabel(v: unknown): string {
  const s = str(v);
  if (!s) {
    return "";
  }
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) {
    return s;
  }
  return d.toLocaleString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const STAGE_LABELS: Record<string, string> = {
  group: "Group stage",
  round_of_32: "Round of 32",
  round_of_16: "Round of 16",
  quarter_final: "Quarter-final",
  semi_final: "Semi-final",
  third_place: "Third place",
  final: "Final",
};
export const stageLabel = (s: unknown): string => STAGE_LABELS[str(s)] ?? str(s);

// ---- tiny presentational atoms (own chrome, not SDK-themed) ----------------
export const C = {
  pitch: "#0b6e4f",
  pitchDark: "#085c41",
  gold: "#ffcc29",
  ink: "#13212b",
  sub: "#5b6b76",
  line: "#e6ebe8",
  bg: "#f5f8f6",
  card: "#ffffff",
};

export function Spinner({ label = "Loading…" }: { label?: string }) {
  return <div style={{ padding: 24, color: C.sub, fontSize: 14 }}>{label}</div>;
}

export function ErrorBox({ error }: { error: unknown }) {
  const msg =
    (error as { data?: { message?: string } })?.data?.message ??
    (error instanceof Error ? error.message : String(error));
  return (
    <pre
      style={{
        whiteSpace: "pre-wrap",
        background: "#fff3f3",
        color: "#9b1c1c",
        border: "1px solid #f6caca",
        borderRadius: 8,
        padding: 12,
        fontSize: 13,
        margin: 0,
      }}
    >
      {msg}
    </pre>
  );
}

export function Panel({
  title,
  right,
  children,
}: {
  title?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        background: C.card,
        border: `1px solid ${C.line}`,
        borderRadius: 14,
        boxShadow: "0 1px 2px rgba(16,40,30,0.04)",
        overflow: "hidden",
      }}
    >
      {(title || right) && (
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
            padding: "14px 18px",
            borderBottom: `1px solid ${C.line}`,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 16, color: C.ink }}>{title}</h2>
          {right}
        </header>
      )}
      <div style={{ padding: 18 }}>{children}</div>
    </section>
  );
}

export function Stat({ label, value, accent }: { label: string; value: React.ReactNode; accent?: boolean }) {
  return (
    <div
      style={{
        background: accent ? C.pitch : C.card,
        color: accent ? "#fff" : C.ink,
        border: `1px solid ${accent ? C.pitch : C.line}`,
        borderRadius: 14,
        padding: "16px 18px",
        minWidth: 120,
        flex: "1 1 0",
      }}
    >
      <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 0.6, opacity: 0.75 }}>
        {label}
      </div>
      <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>{value}</div>
    </div>
  );
}

// Team badge using the country flag emoji (no remote images → sandbox-safe).
export function TeamBadge({ name, flag, size = 18 }: { name: string; flag?: string; size?: number }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
      <span style={{ fontSize: size + 4, lineHeight: 1 }}>{flag || "🏳️"}</span>
      <span>{name}</span>
    </span>
  );
}
