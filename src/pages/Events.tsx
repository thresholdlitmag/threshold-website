const INSTAGRAM_URL = "https://www.instagram.com/threshlitmag";
const FACEBOOK_URL =
  "https://www.facebook.com/p/Threshold-Literary-and-Arts-Magazine-100049047613023/";

const CALENDAR_SRC =
  "https://calendar.google.com/calendar/embed?src=c_f41079ffb114bbeea17fdb8bd8c3e7996f8c90408a4320e977375c1c1b89785f%40group.calendar.google.com&ctz=America%2FNew_York";
/**
 * Recent Instagram posts to feature. Paste the link to any post
 * (e.g. "https://www.instagram.com/p/ABC123xyz/") and it appears
 * below — keep the 2–4 most recent and delete old ones.
 */
const INSTAGRAM_POSTS: string[] = [
  "https://www.instagram.com/reel/Dc_QvPqt6dw/",
];

/** Turn a regular Instagram post link into its embeddable form. */
function instagramEmbedSrc(postUrl: string): string {
  return postUrl.replace(/\/?$/, "/") + "embed/";
}

export default function Events() {
  return (
    <div className="page container">
      <span className="kicker">Mark Your Calendars</span>
      <h1 className="page-title">Events</h1>
      <p className="lede">
        Want to know what's happening with <i>Threshold</i>? Check out our upcoming events, and follow us on social media for updates!
      </p>

      <hr className="rule-double" />

      <div className="embed-frame embed-frame--calendar">
        <iframe
          src={CALENDAR_SRC}
          title="Threshold events calendar"
          scrolling="no"
        />
      </div>

      <div className="section-head">
        <h2>Follow Threshold</h2>
        <span>@threshlitmag</span>
      </div>
      <section className="grid-2">
        <div>
          <p className="byline" style={{ marginBottom: "0.8rem" }}>
            Latest from Facebook
          </p>
          {/* Embed and button share a column the embed's width, so the
              button sits right under the embed's edge, not the label's. */}
          <div className="social-embed social-embed--facebook">
            {/*
              The width/height in this URL are what Facebook actually renders
              at — the plain iframe embed ignores the container, so asking for
              500 wide meant the right edge was cut off on a phone. 320 fits
              the narrowest screen we care about. The height matches the
              Instagram embed beside it (see .embed-frame--social).
            */}
            <div className="embed-frame embed-frame--social embed-frame--facebook">
              <iframe
                src={`https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
                  FACEBOOK_URL,
                )}&tabs=timeline&width=320&height=560&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false`}
                title="Threshold on Facebook"
                scrolling="no"
                allow="encrypted-media"
              />
            </div>
            <p style={{ marginTop: "1rem" }}>
              <a
                className="btn btn--ghost"
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
              >
                Visit Our Facebook
              </a>
            </p>
          </div>
        </div>
        <div>
          <p className="byline" style={{ marginBottom: "0.8rem" }}>
            Latest from Instagram
          </p>
          <div className="social-embed social-embed--instagram">
            {INSTAGRAM_POSTS.length > 0 ? (
              INSTAGRAM_POSTS.map((post) => (
                <div className="embed-frame embed-frame--social embed-frame--instagram" key={post}>
                  <iframe
                    src={instagramEmbedSrc(post)}
                    title="Threshold on Instagram"
                    scrolling="no"
                    allow="encrypted-media"
                  />
                </div>
              ))
            ) : (
              <div className="sidebar__box">
                <h3>@threshlitmag</h3>
                <p>
                  Follow us on Instagram for announcements, featured work, and
                  behind-the-scenes looks at the making of the magazine.
                </p>
              </div>
            )}
            <p style={{ marginTop: "1rem" }}>
              <a
                className="btn btn--ghost"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
              >
                Visit Our Instagram
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}