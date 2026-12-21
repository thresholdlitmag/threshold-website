import { Link } from "react-router-dom";
import WorkCard from "../components/WorkCard";
import { placeLabel, shadwellWinners } from "../data/works";

export default function Shadwell() {
  const pastYears = shadwellWinners();

  return (
    <div className="page container">
      <span className="kicker">The Threshold Competition</span>
      <h1 className="page-title">Shadwell</h1>
      <p className="lede">
        Annual writing competition, judged by outside judges. 
      </p>

      <hr className="rule-double" />

      <section className="prose prose--centered">
        <p className="dropcap">
          Shadwell is <i>Threshold</i>'s annual writing and arts competition.
          Historically, Shadwell has only covered writing, but this year we are expanding
          to also include art! This year, our Shadwell theme is <b>Equinox</b>, which Shadwell submissions must align with.
          Some words to implore creativity are balance, threshold, a between, orthogonal, and parsec. 
          If you submit a piece to Shadwell, it is also automatically considered for the general magazine. 
        </p>
        <p>
          You can submit entries to Shadwell the same way they would be submitted 
          to <i>Threshold</i>-through the submission form. Shadwell is judged by 
          outisde judges, generally published authors. Winning entries are included 
          in <i>Threshold</i>, and winners also receive a pie!
        </p>
      </section>

      {/* Text left, button right — the same two-column call-out the Home
          page uses for submissions. */}
      <section className="callout">
        <div>
          <span className="kicker">Ready?</span>
          <h2>Enter the Shadwell competition</h2>
          <p>
            Head to the submissions page to submit your work for Shadwell.
          </p>
        </div>
        <div className="callout__action">
          <Link className="btn" to="/submit">
            Go to Submissions
          </Link>
        </div>
      </section>

      {/* Filled from the `shadwell` tags in data/works.ts — tag a work
          there and it appears here under its year and category. */}
      {pastYears.length > 0 && (
        <section className="shadwell-winners">
          <div className="section-head">
            <h2>Past Winners</h2>
          </div>

          {pastYears.map(({ year, categories }) => (
            <div className="shadwell-year" key={year}>
              <h3 className="shadwell-year__title">{year}</h3>
              {categories.map(({ value, label, winners }) => (
                <div className="shadwell-category" key={value}>
                  <h4 className="shadwell-category__title">{label}</h4>
                  <div className="grid-3">
                    {winners.map((work) => (
                      <WorkCard
                        key={work.id}
                        work={work}
                        badge={placeLabel(work.shadwell!.place)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
