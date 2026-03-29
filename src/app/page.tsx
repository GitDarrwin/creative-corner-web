import { getSiteContent } from "@/lib/content";
import type { CreativePost, EventItem, WinnerItem } from "@/types/content";

export const revalidate = 300;

const SECTION_INTROS = {
  writing: "Poetry, short fiction, essays, and scripts from student creators.",
  art: "Digital and physical works, concept studies, photography, and mixed media.",
  music: "Original tracks, live sessions, and collaboration experiments.",
};

function formatDate(value: string): string {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "Date TBD";
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function PostCard({ post }: { post: CreativePost }) {
  return (
    <article className="cc-card">
      <a href={post.link}>
        {/* External image hosts are user-managed in the content sheet, so a flexible img tag is intentional here. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.imageUrl} alt={`Cover artwork for ${post.title}`} />
      </a>
      <div className="cc-card-body">
        <h4>
          <a href={post.link}>{post.title}</a>
        </h4>
        <p className="cc-meta">
          By {post.author} | {formatDate(post.publishedAt)}
        </p>
        <p>{post.summary}</p>
        <div className="cc-tags">
          {post.tags.map((tag) => (
            <span key={`${post.id}-${tag}`} className="cc-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function SectionBlock({
  id,
  title,
  subtitle,
  posts,
}: {
  id: "writing" | "art" | "music";
  title: string;
  subtitle: string;
  posts: CreativePost[];
}) {
  return (
    <section className="cc-section" id={id}>
      <h3>{title}</h3>
      <p className="cc-subtext">{subtitle}</p>
      <div className="cc-grid-3">
        {posts.length ? (
          posts.slice(0, 3).map((post) => <PostCard key={post.id} post={post} />)
        ) : (
          <div className="cc-empty">
            No posts available yet. Add rows to Google Sheets for this section.
          </div>
        )}
      </div>
    </section>
  );
}

function EventRow({ item }: { item: EventItem }) {
  return (
    <li>
      <a href={item.link}>
        <span className="cc-list-title">{item.title}</span>
        <span className="cc-list-meta">
          {item.status} | {formatDate(item.date)} | {item.author}
        </span>
      </a>
    </li>
  );
}

function WinnerRow({ item }: { item: WinnerItem }) {
  return (
    <li>
      <a href={item.link}>
        <span className="cc-list-title">{item.title}</span>
        <span className="cc-list-meta">
          {formatDate(item.date)} | {item.author}
        </span>
      </a>
    </li>
  );
}

export default async function Home() {
  const content = await getSiteContent();

  return (
    <main className="cc-page">
      <div className="cc-shell">
        <header className="cc-topbar">
          <strong>AUT THE CREATIVES&apos; CORNER</strong>
          <nav aria-label="Primary navigation">
            <a href="#home">Home</a>
            <a href="#writing">Writing</a>
            <a href="#art">Art</a>
            <a href="#music">Music</a>
            <a href="#events">Competitions & Events</a>
            <a href="#about">About</a>
          </nav>
        </header>

        <section className="cc-hero cc-section" id="home">
          <span className="cc-pill">Auckland University of Technology Student Club</span>
          <h1>Student work deserves a stage, not a hidden folder.</h1>
          <p>
            A live portfolio and community hub for writing, art, music, competitions,
            and events. Publish once and your sections update automatically.
          </p>
          <div className="cc-source-badge">
            Data source: {content.source === "google-sheets" ? "Google Sheets" : "Fallback sample content"}
          </div>
        </section>

        <section className="cc-section" aria-label="Section links">
          <h3>Explore Streams</h3>
          <p className="cc-subtext">Every stream has its own spotlight and archive.</p>
          <div className="cc-grid-3">
            <a className="cc-tile" href="#writing">
              <h4>Writing</h4>
              <p>{SECTION_INTROS.writing}</p>
            </a>
            <a className="cc-tile" href="#art">
              <h4>Art</h4>
              <p>{SECTION_INTROS.art}</p>
            </a>
            <a className="cc-tile" href="#music">
              <h4>Music</h4>
              <p>{SECTION_INTROS.music}</p>
            </a>
          </div>
        </section>

        <SectionBlock
          id="writing"
          title="Writing"
          subtitle={SECTION_INTROS.writing}
          posts={content.writing}
        />
        <SectionBlock id="art" title="Art" subtitle={SECTION_INTROS.art} posts={content.art} />
        <SectionBlock
          id="music"
          title="Music"
          subtitle={SECTION_INTROS.music}
          posts={content.music}
        />

        <section className="cc-section" id="events">
          <h3>Competitions & Events</h3>
          <p className="cc-subtext">
            Upcoming opportunities and winner highlights pulled from your content feed.
          </p>
          <div className="cc-grid-2">
            <article className="cc-panel">
              <h4>Upcoming</h4>
              <ul className="cc-list">
                {content.upcoming.length ? (
                  content.upcoming.map((item) => <EventRow key={item.id} item={item} />)
                ) : (
                  <li>
                    <span className="cc-list-meta">No upcoming items yet.</span>
                  </li>
                )}
              </ul>
            </article>

            <article className="cc-panel">
              <h4>Past Winners</h4>
              <ul className="cc-list">
                {content.winners.length ? (
                  content.winners.map((item) => <WinnerRow key={item.id} item={item} />)
                ) : (
                  <li>
                    <span className="cc-list-meta">No winner records yet.</span>
                  </li>
                )}
              </ul>
            </article>
          </div>
        </section>

        <section className="cc-section" id="about">
          <h3>About The Club</h3>
          <p className="cc-subtext">A student-run platform for creation, critique, and collaboration.</p>
          <div className="cc-about-grid">
            <article className="cc-panel">
              <h4>Mission</h4>
              <p>
                Build an inclusive creative culture where students can publish real work,
                gather constructive feedback, and grow portfolio confidence.
              </p>
              <h4>How Publishing Works</h4>
              <ul className="cc-list">
                <li>
                  <span className="cc-list-meta">Executives add rows in Google Sheets.</span>
                </li>
                <li>
                  <span className="cc-list-meta">Section and status fields control placement on the site.</span>
                </li>
                <li>
                  <span className="cc-list-meta">No frontend code edits needed for regular updates.</span>
                </li>
              </ul>
            </article>

            <article className="cc-panel">
              <h4>Contact</h4>
              <p>
                Email: creatives.corner@aut.ac.nz
                <br />
                Instagram: @autcreativescorner
              </p>
              <h4>Recommended Labels</h4>
              <p className="cc-list-meta">
                Writing, Art, Music, comp-open, event-upcoming, winner, Competition,
                Event, comp-closed, event-done, 2026
              </p>
            </article>
          </div>
        </section>

        <footer className="cc-footer">
          Last refreshed: {formatDate(content.updatedAt)} | Powered by Next.js and Google Sheets API
        </footer>
      </div>
    </main>
  );
}
