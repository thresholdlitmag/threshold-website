import { WorkType } from "../data/works";
import {
  type FormattedBlock,
  parseFormatted,
  renderInline,
} from "../lib/textFormat";

interface WorkTextProps {
  text: string;
  type: WorkType;
  /** Render only the first N stanzas/paragraphs (for previews). */
  limit?: number;
  dropcap?: boolean;
}

/**
 * Renders a work's fullText. Blank lines separate stanzas/paragraphs;
 * within a poetry stanza, single line breaks are preserved.
 *
 * Both alignment and emphasis come from the tag syntax documented in
 * lib/textFormat — `[center]`, `[right]`, `[i]`, `[b]` and so on. A poem
 * with no tags in it renders exactly as it did before.
 */
export default function WorkText({
  text,
  type,
  limit,
  dropcap = false,
}: WorkTextProps) {
  // `slice(0, undefined)` returns the whole array, so an absent limit
  // needs no special case.
  const blocks = parseFormatted(text).slice(0, limit);

  // The drop cap belongs on the first ordinary paragraph: not a heading,
  // and not a centred or right-set one like an opening epigraph, where a
  // big letter floated to the left edge sits apart from the rest of its
  // centred line.
  const firstText = blocks.findIndex(
    (block) => !block.heading && block.align === "left",
  );

  function renderHeading(block: FormattedBlock, i: number) {
    return (
      <h3
        key={i}
        className={
          block.align === "left"
            ? "work-heading"
            : `work-heading text-${block.align}`
        }
      >
        {renderInline(block.lines[0].text)}
      </h3>
    );
  }

  if (type === "poetry") {
    return (
      <div className="poem">
        {blocks.map((stanza, i) => stanza.heading ? renderHeading(stanza, i) : (
          <p key={i}>
            {stanza.lines.map((line, j) => (
              <span
                key={j}
                className={
                  line.align === "left"
                    ? "poem__line"
                    : `poem__line poem__line--${line.align}`
                }
              >
                {renderInline(line.text)}
              </span>
            ))}
          </p>
        ))}
      </div>
    );
  }

  return (
    <div className="prose">
      {blocks.map((paragraph, i) => {
        if (paragraph.heading) return renderHeading(paragraph, i);

        const classes = [
          i === firstText && dropcap ? "dropcap" : "",
          paragraph.align === "left" ? "" : `text-${paragraph.align}`,
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <p key={i} className={classes || undefined}>
            {/* A prose paragraph's lines flow together, so they are
                rejoined and left for the browser to wrap. */}
            {renderInline(paragraph.lines.map((line) => line.text).join("\n"))}
          </p>
        );
      })}
    </div>
  );
}
