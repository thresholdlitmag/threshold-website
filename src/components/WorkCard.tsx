import { Link } from "react-router-dom";
import WorkVisual from "./WorkVisual";
import Formatted from "../lib/textFormat";
import { Work, isVisual, typeLabel } from "../data/works";

interface WorkCardProps {
  work: Work;
  /** An extra tag shown first, e.g. "1st Place" on the Shadwell page. */
  badge?: string;
}

/**
 * A work's preview card: its image or excerpt, then title, author and
 * tags. Used by the Gallery and by Shadwell's Past Winners, so a piece
 * looks the same wherever it's listed.
 */
export default function WorkCard({ work, badge }: WorkCardProps) {
  return (
    <article className="work">
      <Link to={`/gallery/${work.id}`} className="work__link">
        {isVisual(work) ? (
          <WorkVisual work={work} />
        ) : (
          <blockquote className="work__text">
            {work.excerpt?.split(" / ").map((line, i) => (
              <p key={i}>
                <Formatted text={line} />
              </p>
            ))}
          </blockquote>
        )}
      </Link>
      <div className="work__meta">
        <h3>
          <Link to={`/gallery/${work.id}`}>{work.title}</Link>
        </h3>
        <p className="byline" style={{ marginBottom: 0 }}>
          {work.author}
        </p>
        <p className="work__tags">
          {badge && <span className="tag tag--place">{badge}</span>}
          <span className="tag">{typeLabel(work)}</span>
          <span className="tag tag--volume">{work.volume}</span>
        </p>
      </div>
    </article>
  );
}
