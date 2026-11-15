import { Fragment, type ReactNode } from "react";
import { clsx } from "clsx";

/** Inline **bold**, *italic* and ~sound effects~ (comic "Grrrr!", "SPLASH!") — the only markup the content uses. */
export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|~([^~]+)~/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      m[1] !== undefined ? (
        <strong key={k++} className="font-extrabold">
          {m[1]}
        </strong>
      ) : m[2] !== undefined ? (
        <em key={k++}>{m[2]}</em>
      ) : (
        <span key={k++} className="sfx">
          {m[3]}
        </span>
      )
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/**
 * Renders content RichText: each entry is a paragraph; consecutive "- " entries form a list;
 * "> " entries are callouts (e.g. "Pause and guess before you read on").
 */
export function RichText({ blocks, className, size = "lg" }: { blocks: string[]; className?: string; size?: "base" | "lg" }) {
  const groups: { kind: "p" | "ul" | "callout"; items: string[] }[] = [];
  for (const b of blocks) {
    const kind = b.startsWith("- ") ? "ul" : b.startsWith("> ") ? "callout" : "p";
    const text = kind === "p" ? b : b.slice(2);
    const lastGroup = groups[groups.length - 1];
    if (kind === "ul" && lastGroup?.kind === "ul") lastGroup.items.push(text);
    else groups.push({ kind, items: [text] });
  }
  const textSize = size === "lg" ? "text-lg leading-relaxed" : "text-base leading-relaxed";
  return (
    <div className={clsx("space-y-3", textSize, className)}>
      {groups.map((g, i) => (
        <Fragment key={i}>
          {g.kind === "p" && (
            <p>
              <Inline text={g.items[0]} />
            </p>
          )}
          {g.kind === "callout" && (
            <p className="rounded-2xl bg-saffron-soft px-4 py-2 font-display font-bold">
              <Inline text={g.items[0]} />
            </p>
          )}
          {g.kind === "ul" && (
            <ul className="space-y-1.5">
              {g.items.map((it, j) => (
                <li key={j} className="flex gap-2">
                  <span aria-hidden className="mt-0.5 shrink-0 text-base">🌿</span>
                  <span>
                    <Inline text={it} />
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Fragment>
      ))}
    </div>
  );
}
