import { ReactNode } from "react";

/**
 * A small formatting syntax for the writing in data/works.ts.
 *
 * Poems are not plain paragraphs. A line may want to sit to the right of
 * the page, a refrain may want centring, a word may want emphasis — and
 * none of that survives a text field that only understands line breaks.
 * This adds the smallest set of tags that covers what poets actually ask
 * for, in a form an editor can type without knowing any HTML.
 *
 * ── the tags ─────────────────────────────────────────────────────────
 *
 *   [i]…[/i]   italic
 *   [b]…[/b]   bold          (these nest: [b]bold [i]and italic[/i][/b])
 *
 *   [br]       new line inside a prose paragraph, without an indent
 *
 *   [h]…[/h]   a heading: bigger, bold text on a line of its own. It
 *              always stands as its own block, so it needs no blank
 *              lines around it, and it can be aligned like any line:
 *              [center][h]Part One[/h][/center]
 *
 *   [center]…[/center]       alignment. Either wrap a single line:
 *   [right]…[/right]
 *   [left]…[/left]               [center]a centred line[/center]
 *
 *                            …or put the tag alone on its own line to
 *                            align everything until it is closed:
 *
 *                                [right]
 *                                three lines
 *                                all sitting
 *                                to the right
 *                                [/right]
 *
 * Leading spaces are preserved, so a poem can be indented by typing
 * spaces at the start of a line the way it would be on paper. The indent
 * shared by every line after the first (the code's indent in works.ts)
 * is ignored, so only spaces beyond it count.
 *
 * Anything that isn't a recognised tag is left exactly as written, and
 * so is a tag that is never closed — a typo shows up on the page as the
 * text you typed rather than silently swallowing the rest of the poem.
 */

export type Align = "left" | "center" | "right";

export interface FormattedLine {
  text: string;
  align: Align;
}

export interface FormattedBlock {
  /** The lines of one stanza or paragraph. */
  lines: FormattedLine[];
  /** Alignment of the block as a whole, used for prose paragraphs. */
  align: Align;
  /** Set by `[h]…[/h]`: the block is a single heading line. */
  heading?: boolean;
}

/* An alignment tag alone on its line opens or closes a run. */
const OPEN_ONLY = /^\[(left|center|right)\]$/;
const CLOSE_ONLY = /^\[\/(left|center|right)\]$/;
/* An alignment tag wrapping an entire line aligns just that line. */
const WHOLE_LINE = /^\[(left|center|right)\]([\s\S]*)\[\/(left|center|right)\]$/;
/* A heading tag wrapping an entire line (after any alignment tag). */
const HEADING = /^\[h\]([\s\S]*)\[\/h\]$/;

/* Inline emphasis. Both spellings of each so `[em]` and `[strong]` work
   for anyone who reaches for the HTML name. */
const INLINE: Record<string, "em" | "strong"> = {
  i: "em",
  em: "em",
  b: "strong",
  strong: "strong",
  // Headings are their own blocks on a work's page (see parseFormatted);
  // anywhere else, such as a card excerpt, they read as bold.
  h: "strong",
};
const INLINE_OPEN = /\[(i|b|em|strong|h)\]/;

/* A line break inside a paragraph. Prose rejoins a paragraph's lines
   into one flowing block, so this is how to start a new line there —
   flush left, since the first-line indent applies only once. */
const BREAK = "[br]";

/**
 * Index of the `[/tag]` matching an already-consumed `[tag]`, or -1.
 *
 * Counts depth rather than taking the first closer, so the inner pair in
 * `[b]one [b]two[/b] three[/b]` closes before the outer one does.
 */
function findClose(source: string, tag: string): number {
  const open = `[${tag}]`;
  const close = `[/${tag}]`;
  let depth = 0;
  let i = 0;

  while (i < source.length) {
    if (source.startsWith(close, i)) {
      if (depth === 0) return i;
      depth -= 1;
      i += close.length;
    } else if (source.startsWith(open, i)) {
      depth += 1;
      i += open.length;
    } else {
      i += 1;
    }
  }
  return -1;
}

/** Turns the inline tags in one line into `<em>` / `<strong>` nodes. */
export function renderInline(text: string): ReactNode {
  const out: ReactNode[] = [];
  let rest = text;
  let key = 0;

  // Plain text, with each `[br]` turned into a line break.
  function pushText(segment: string) {
    segment.split(BREAK).forEach((piece, i) => {
      if (i > 0) out.push(<br key={key++} />);
      if (piece) out.push(piece);
    });
  }

  while (rest.length > 0) {
    const open = INLINE_OPEN.exec(rest);
    if (!open) {
      pushText(rest);
      break;
    }

    if (open.index > 0) pushText(rest.slice(0, open.index));

    const tag = open[1];
    const after = rest.slice(open.index + open[0].length);
    const closeAt = findClose(after, tag);

    // Never closed — print the tag as typed and carry on, so the mistake
    // is visible instead of eating everything after it.
    if (closeAt < 0) {
      out.push(open[0]);
      rest = after;
      continue;
    }

    const Element = INLINE[tag];
    out.push(
      <Element key={key++}>{renderInline(after.slice(0, closeAt))}</Element>,
    );
    // `[/` + tag + `]`
    rest = after.slice(closeAt + tag.length + 3);
  }

  return out;
}

/**
 * Removes the indentation that comes from the code, not the poem.
 *
 * In works.ts a piece is written inside a template literal, and every
 * line after the first is usually indented to line up with the code
 * around it. That shared indent is stripped from lines 2 onward, so
 * only spaces beyond it — the poet's own indents — reach the page.
 * The first line sits right after the backtick and is left alone.
 */
function dedent(text: string): string[] {
  const lines = text.split("\n");
  const rest = lines.slice(1).filter((line) => line.trim() !== "");
  if (rest.length === 0) return lines;

  const common = Math.min(
    ...rest.map((line) => /^[ \t]*/.exec(line)![0].length),
  );
  if (common === 0) return lines;

  return lines.map((line, i) => (i === 0 ? line : line.slice(common)));
}

/* An alignment tag at the start of a line of text, or a closer at its end. */
const LEADING_ALIGN = /^(\s*)\[(left|center|right)\](.*)$/;
const TRAILING_ALIGN = /^(.*?)\[\/(left|center|right)\]\s*$/;

/**
 * Lets an alignment run open or close on a line of text, not just on a
 * line of its own:
 *
 *     [right]first line            [right]
 *     second line          ═══►    first line
 *     last line[/right]            second line
 *                                  last line
 *                                  [/right]
 *
 * Only splits when the other half of the pair exists, so a `[center]`
 * that's never closed stays where it was typed, as text.
 */
function splitAlignTags(lines: string[]): string[] {
  const out: string[] = [];

  lines.forEach((line, n) => {
    const trimmed = line.trim();
    const whole = WHOLE_LINE.exec(trimmed);
    if (
      // Blank lines are stanza breaks and must survive as they are.
      trimmed === "" ||
      (whole && whole[1] === whole[3]) ||
      OPEN_ONLY.test(trimmed) ||
      CLOSE_ONLY.test(trimmed)
    ) {
      out.push(line);
      return;
    }

    let body = line;
    let closer: string | undefined;

    const lead = LEADING_ALIGN.exec(body);
    if (lead) {
      const later = [lead[3], ...lines.slice(n + 1)].join("\n");
      if (later.includes(`[/${lead[2]}]`)) {
        out.push(`[${lead[2]}]`);
        body = lead[1] + lead[3];
      }
    }

    const trail = TRAILING_ALIGN.exec(body);
    if (trail && trail[1].trim() && out.includes(`[${trail[2]}]`)) {
      body = trail[1];
      closer = `[/${trail[2]}]`;
    }

    if (body.trim()) out.push(body);
    if (closer) out.push(closer);
  });

  return out;
}

const INLINE_TAG = /\[(\/?)(i|b|em|strong|h)\]/g;
/* A line's leading alignment tag and trailing closer, kept outermost. */
const ALIGN_SHELL =
  /^(\s*(?:\[(?:left|center|right)\])?)([\s\S]*?)((?:\[\/(?:left|center|right)\])?\s*)$/;

/**
 * Lets `[i]`, `[b]` and the rest span several lines.
 *
 * `renderInline` works a line at a time, so an `[i]` opened on one line
 * and closed three lines later would otherwise print as text. Here each
 * line that falls inside the span is given its own opener and closer, so
 * every line is complete on its own:
 *
 *     [i]one          [i]one[/i]
 *     two      ═══►   [i]two[/i]
 *     three[/i]       [i]three[/i]
 *
 * As everywhere else, an opener with no closer anywhere after it is left
 * alone and prints as typed.
 */
function carryInline(lines: string[]): string[] {
  let open: string[] = [];

  return lines.map((line, n) => {
    const trimmed = line.trim();
    if (trimmed === "" || OPEN_ONLY.test(trimmed) || CLOSE_ONLY.test(trimmed)) {
      return line;
    }

    const carried = open;
    const stack = [...open];
    const later = lines.slice(n + 1).join("\n");

    INLINE_TAG.lastIndex = 0;
    let tag: RegExpExecArray | null;
    while ((tag = INLINE_TAG.exec(line))) {
      const [, slash, name] = tag;
      if (slash) {
        const at = stack.lastIndexOf(name);
        if (at >= 0) stack.splice(at, 1);
      } else {
        const rest = line.slice(tag.index + tag[0].length) + "\n" + later;
        if (findClose(rest, name) >= 0) stack.push(name);
      }
    }
    open = stack;

    const prefix = carried.map((name) => `[${name}]`).join("");
    const suffix = [...stack]
      .reverse()
      .map((name) => `[/${name}]`)
      .join("");
    if (!prefix && !suffix) return line;

    // Inside any alignment tags on the line, so `[center]…[/center]`
    // still reads as a whole-line alignment.
    const [, head, middle, tail] = ALIGN_SHELL.exec(line)!;
    const indent = /^\s*/.exec(middle)![0];
    return head + indent + prefix + middle.slice(indent.length) + suffix + tail;
  });
}

/**
 * Splits a piece into blocks (stanzas or paragraphs) and resolves each
 * line's alignment. Inline tags are left in the text for `renderInline`.
 */
export function parseFormatted(text: string): FormattedBlock[] {
  const blocks: FormattedBlock[] = [];
  const runs: Align[] = [];
  let lines: FormattedLine[] = [];

  function flush() {
    if (lines.length === 0) return;
    blocks.push({ lines, align: lines[0].align });
    lines = [];
  }

  const source = carryInline(splitAlignTags(dedent(text)));

  for (let n = 0; n < source.length; n++) {
    const raw = source[n];
    // Trailing whitespace is invisible noise; leading whitespace is the
    // poet's indent, so only one end gets trimmed.
    const line = raw.replace(/\s+$/, "");
    const trimmed = line.trim();

    // A blank line ends the stanza.
    if (trimmed === "") {
      flush();
      continue;
    }

    // An opener only counts if its closer comes later. Otherwise it's
    // ordinary text that happens to look like a tag, and is printed.
    const open = OPEN_ONLY.exec(trimmed);
    if (open && source.slice(n + 1).some((l) => l.trim() === `[/${open[1]}]`)) {
      runs.push(open[1] as Align);
      continue;
    }

    const close = CLOSE_ONLY.exec(trimmed);
    if (close) {
      // Only close the run it actually names, so a stray `[/right]`
      // can't cancel an open `[center]`.
      if (runs[runs.length - 1] === close[1]) runs.pop();
      continue;
    }

    const runAlign = runs.length > 0 ? runs[runs.length - 1] : "left";
    const whole = WHOLE_LINE.exec(trimmed);

    const resolved: FormattedLine =
      whole && whole[1] === whole[3]
        ? { text: whole[2], align: whole[1] as Align }
        : { text: line, align: runAlign };

    // A heading breaks out of the stanza or paragraph around it.
    const heading = HEADING.exec(resolved.text.trim());
    if (heading) {
      flush();
      blocks.push({
        lines: [{ text: heading[1], align: resolved.align }],
        align: resolved.align,
        heading: true,
      });
      continue;
    }

    lines.push(resolved);
  }

  flush();
  return blocks;
}

/**
 * Inline tags only, for the short excerpts on gallery and home cards.
 *
 * Without this a poem formatted with `[i]` would show the brackets
 * themselves on its card while reading correctly on its own page.
 */
export default function Formatted({ text }: { text: string }) {
  return <>{renderInline(text)}</>;
}
