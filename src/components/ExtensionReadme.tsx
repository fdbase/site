import { Fragment, type ReactNode } from "react";
import type { Locale } from "../content";
import { EXTENSION_DOCS } from "../data/extensionDocs";

interface ReadmeSection {
  heading: string;
  blocks: Array<
    | { kind: "p"; text: string }
    | { kind: "ul"; items: string[] }
    | { kind: "ol"; items: string[] }
  >;
}

/**
 * Render inline **bold** and `code` safely as React nodes (zero dangerouslySetInnerHTML).
 */
function renderInline(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
      return (
        <strong key={i} className="font-semibold text-[var(--tone-ink)]">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith("`") && tok.endsWith("`") && tok.length > 2) {
      return (
        <code
          key={i}
          className="rounded-[4px] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-mono text-[12.5px] text-[var(--tone-ink)]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={i}>{tok}</Fragment>;
  });
}

function parseReadme(markdown: string): { lead: string; sections: ReadmeSection[] } {
  const lines = markdown.split(/\r?\n/);
  let lead = "";
  const sections: ReadmeSection[] = [];
  let current: ReadmeSection | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    // Skip top-level H1 (already shown in page header)
    if (line.startsWith("# ") && !line.startsWith("## ")) {
      continue;
    }

    if (line.startsWith("## ")) {
      current = { heading: line.slice(3).trim(), blocks: [] };
      sections.push(current);
      continue;
    }

    if (!current) {
      lead = lead ? `${lead} ${line}` : line;
      continue;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      const item = line.slice(2).trim();
      const last = current.blocks[current.blocks.length - 1];
      if (last && last.kind === "ul") {
        last.items.push(item);
      } else {
        current.blocks.push({ kind: "ul", items: [item] });
      }
      continue;
    }

    const orderedMatch = line.match(/^\d+\.\s+(.+)$/);
    if (orderedMatch) {
      const item = orderedMatch[1].trim();
      const last = current.blocks[current.blocks.length - 1];
      if (last && last.kind === "ol") {
        last.items.push(item);
      } else {
        current.blocks.push({ kind: "ol", items: [item] });
      }
      continue;
    }

    current.blocks.push({ kind: "p", text: line });
  }

  return { lead, sections };
}

export function ExtensionReadme({ slug, locale }: { slug: string; locale: Locale }) {
  const doc = EXTENSION_DOCS[slug];
  const raw = doc ? (locale === "zh" ? doc.zh : doc.en) : "";
  if (!raw) return null;

  const { lead, sections } = parseReadme(raw);
  if (!lead && sections.length === 0) return null;

  return (
    <section className="mt-10 max-w-[720px] space-y-7 border-t border-[var(--tone-border-subtle)] pt-8">
      {lead && (
        <p className="text-[15.5px] leading-[1.72] text-[var(--tone-ink-secondary)]">
          {renderInline(lead)}
        </p>
      )}

      {sections.map((section) => (
        <div key={section.heading} className="space-y-3">
          <h2 className="text-[17px] font-semibold text-[var(--tone-ink)]">
            {section.heading}
          </h2>

          {section.blocks.map((block, idx) => {
            if (block.kind === "ul") {
              return (
                <ul
                  key={idx}
                  className="space-y-2 text-[14.5px] leading-[1.7] text-[var(--tone-ink-secondary)]"
                >
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tone-ink-faint)]"
                      />
                      <span>{renderInline(item)}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            if (block.kind === "ol") {
              return (
                <ol
                  key={idx}
                  className="space-y-2 text-[14.5px] leading-[1.7] text-[var(--tone-ink-secondary)]"
                >
                  {block.items.map((item, stepIdx) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="tone-tabular mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--tone-bg-subtle)] font-mono text-[12px] font-medium text-[var(--tone-ink-muted)]">
                        {stepIdx + 1}
                      </span>
                      <span>{renderInline(item)}</span>
                    </li>
                  ))}
                </ol>
              );
            }
            return (
              <p
                key={idx}
                className="text-[14.5px] leading-[1.7] text-[var(--tone-ink-secondary)]"
              >
                {renderInline(block.text)}
              </p>
            );
          })}
        </div>
      ))}
    </section>
  );
}
