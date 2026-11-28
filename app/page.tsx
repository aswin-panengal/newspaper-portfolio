import Image from "next/image";
import { EditionIntro } from "./_components/edition-intro";
import { Envelope, Fingerprint, Paperclip, PencilMark } from "./_components/editorial-details";
import { PhotoLoupe } from "./_components/photo-loupe";
import { Dateline, RunningPress, ScrollReveals } from "./_components/press";
import { SectionLink } from "./_components/section-link";
import { edition, featuredProject, frontPageDispatch, otherProjects, type Project } from "./edition";

function ProjectPhoto({
  project,
  sizes,
}: {
  project: Project;
  sizes: string;
}) {
  const photo = (
    <div className="photo project-photo printed-photo">
      <Image
        className="photo-print"
        src={project.image.src}
        alt={project.image.alt}
        fill
        sizes={sizes}
      />
    </div>
  );

  return (
    <figure className="project-figure">
      {project === featuredProject ? (
        <PhotoLoupe src={project.image.src}>{photo}</PhotoLoupe>
      ) : (
        photo
      )}
      {project.paperclip && <Paperclip gradientId={`clip-metal-${project.id}`} />}
      <figcaption>{project.image.caption}</figcaption>
    </figure>
  );
}

function ProjectCopy({ project }: { project: Project }) {
  return (
    <div className="project-copy">
      <p className="folio rubric">
        {project.desk} <span> / </span> {project.name}
      </p>
      <h3>{project.headline}</h3>
      <p>{project.description}</p>
      <p className="project-stack">{project.stack}</p>
      {(project.repository || project.action) && (
        <div className="article-links">
          {project.repository && (
            <a href={project.repository} aria-label={`${project.name} source on GitHub`}>
              Source on GitHub
            </a>
          )}
          {project.action && <a href={project.action.url}>{project.action.label}</a>}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  // Start every dateline with the same timestamp so the printed cover matches the live page.
  const printedAt = new Date().toISOString();

  return (
    <>
      <EditionIntro printedAt={printedAt} />
      <SectionLink className="skip-link" section="front-content">
        Skip to front page
      </SectionLink>
      <ScrollReveals />
      <main id="front-page" tabIndex={-1}>
        {/* Front page with the masthead, headline and featured story. */}
        <div className="edition-page front-edition" id="top">
          <header className="max-shell masthead" role="banner">
            <div className="edition-line folio">
              <span>
                Vol. {edition.volume} — No. {edition.issue}
              </span>
              <Dateline printedAt={printedAt} />
              <span>{edition.location}</span>
            </div>
            <div className="nameplate">
              <div className="nameplate-note folio">
                <span className="ornament" aria-hidden="true">
                  ✦
                </span>{" "}
                Independent
                <br /> Digital Edition
              </div>
              <p className="paper-name">{edition.paper}</p>
              <div className="nameplate-note folio">
                <span className="ornament" aria-hidden="true">
                  ✦
                </span>{" "}
                Established
                <br /> {edition.established}
              </div>
            </div>
            <nav className="section-index folio" aria-label="Section index">
              <SectionLink section="front-page" className="index-front">
                Front Page
              </SectionLink>
              <SectionLink section="the-story">The Story</SectionLink>
              <SectionLink section="selected-work">Selected Work</SectionLink>
              <SectionLink section="classifieds">Classifieds</SectionLink>
            </nav>
          </header>

          <section
            id="front-content"
            className="front-grid max-shell"
            aria-labelledby="front-title"
            tabIndex={-1}
          >
            <article className="headline">
              <div className="front-label folio">
                <span>Special Portfolio Edition</span>
                <span>Issue No. {edition.issue}</span>
              </div>
              <h1
                id="front-title"
                aria-label={`Who is ${edition.shortName}?`}
              >
                <span className="headline-line">
                  <span>
                    <span className="headline-highlight">Who</span> is
                  </span>
                </span>{" "}
                <span className="headline-line">
                  <span>{edition.shortName}?</span>
                </span>
              </h1>
              <p className="deck">{edition.frontPageDeck}</p>
            </article>

            <figure className="front-portrait">
              <PhotoLoupe src={edition.portrait.src}>
                <div className="photo portrait printed-photo">
                  <Image
                    className="photo-print"
                    src={edition.portrait.src}
                    alt={edition.portrait.alt}
                    fill
                    preload
                    sizes="(max-width: 650px) 90vw, (max-width: 900px) 42vw, 32vw"
                  />
                </div>
              </PhotoLoupe>
              <figcaption className="portrait-caption">
                <strong>{edition.name}</strong>
                <Fingerprint />
                <span className="portrait-age">Age: {edition.age}</span>
              </figcaption>
            </figure>

            <aside className="front-brief" aria-labelledby="dispatch-title">
              <div>
                <p className="folio dispatch-label">
                  <span aria-hidden="true">✦</span> The Dispatch
                </p>
              </div>
              <div className="brief-story">
                <p className="folio rubric">Featured story</p>
                <div className="photo brief-photo printed-photo">
                  <Image
                    className="photo-print"
                    src={featuredProject.image.src}
                    alt=""
                    fill
                    sizes="(max-width: 650px) 30vw, 16vw"
                  />
                </div>
                <h2 id="dispatch-title">{frontPageDispatch.headline}</h2>
                <p>{frontPageDispatch.summary}</p>
                <SectionLink className="text-link pencil-anchor" section={featuredProject.id}>
                  Read the story
                  <PencilMark shape="arrow" />
                </SectionLink>
              </div>
              <p className="folio availability">
                <span aria-hidden="true">●</span> {edition.availability}
              </p>
            </aside>
          </section>
        </div>

        <section
          id="the-story"
          className="edition-page max-shell story-edition"
          aria-labelledby="story-title"
          tabIndex={-1}
        >
          <div className="story-copy-edition">
            <div className="section-rail folio">
              <span>The Cover Story</span>
              <span>Profile</span>
            </div>
            <h2 id="story-title" className="section-title" data-ink>
              {edition.story.headline}
            </h2>
            <div className="byline folio">
              <span>By the Editorial Desk</span>
              <span>{edition.location}</span>
            </div>
            <div className="cover-copy">
              <div className="cover-lede">
                <p className="subdeck">
                  {edition.story.subheadline}
                </p>
                <p>{edition.introduction}</p>
              </div>
              {edition.profile.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={index === 0 ? "dropcap" : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <aside className="cover-aside">
            <p className="folio rubric cover-note pencil-anchor" data-pencil>
              Profile notes
              <PencilMark shape="circle" />
            </p>
            <blockquote>
              <p>“{edition.pullQuote}”</p>
              <cite className="folio">{edition.story.quoteCredit}</cite>
            </blockquote>
            <dl className="education">
              {edition.education.map((item) => (
                <div key={item.year}>
                  <dt>{item.year}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </section>

        <section id="selected-work" aria-labelledby="work-title" tabIndex={-1}>
          <div id={featuredProject.id} className="edition-page max-shell lead-edition" tabIndex={-1}>
            <div className="section-rail folio">
              <span>Selected Work</span>
              <span>Project Desk</span>
              <span className="filing-stamp" aria-hidden="true">Filed</span>
            </div>
            <h2 id="work-title" className="section-title" data-ink>
              Stories worth{" "}
              <span className="pencil-anchor" data-pencil>
                printing
                <PencilMark shape="underline" />
              </span>
            </h2>
            <article className="lead-project">
              <ProjectPhoto
                project={featuredProject}
                sizes="(max-width: 760px) 92vw, (max-width: 1740px) 63vw, 1050px"
              />
              <ProjectCopy project={featuredProject} />
            </article>
          </div>
          {otherProjects.length > 0 && (
            <div className="edition-page max-shell secondary-projects">
              {otherProjects.map((project) => (
                <article key={project.id} id={project.id}>
                  <ProjectPhoto
                    project={project}
                    sizes="(max-width: 760px) 92vw, 45vw"
                  />
                  <ProjectCopy project={project} />
                </article>
              ))}
            </div>
          )}
        </section>

        <div className="edition-page max-shell business-grid">
          <section id="experience" aria-labelledby="experience-title">
            <div className="section-rail folio">
              <span>Business Desk</span>
            </div>
            <h2 id="experience-title" className="section-title" data-ink>
              The career chronicles
            </h2>
            <ol className="careers">
              {edition.experience.map((job) => (
                <li key={job.role}>
                  <p className="folio rubric">{job.date}</p>
                  <div>
                    <h3>{job.role}</h3>
                    <p className="organization">{job.organization}</p>
                    <p>{job.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section id="skills" aria-labelledby="skills-title">
            <div className="section-rail folio">
              <span>Reference Desk</span>
            </div>
            <h2 id="skills-title" className="section-title" data-ink>
              The technical bulletin
            </h2>
            <dl className="skills">
              {edition.skills.map((group) => (
                <div key={group.name}>
                  <dt>{group.name}</dt>
                  <dd>{group.tools}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>

      <footer id="classifieds" className="edition-page back-edition" tabIndex={-1}>
        <section className="max-shell" aria-labelledby="contact-title">
          <div className="section-rail folio">
            <span>Classifieds</span>
            <span>Correspondence</span>
          </div>
          <div className="classified">
            <div>
              <h2 id="contact-title" className="section-title" data-ink>
                Have a story
                <br /> worth building?
              </h2>
              <p>“Good ideas deserve more than a headline.”</p>
            </div>
            <div className="contact-block">
              <p className="folio rubric">
                Write to {edition.shortName}
              </p>
              <a className="contact-email" href={`mailto:${edition.email}`}>
                <Envelope />
                {edition.email}
              </a>
              <ul className="article-links">
                {edition.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.url}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <RunningPress />
        <div className="end-mark max-shell">
          <p>
            <span aria-hidden="true">✦</span> End of this edition.{" "}
            <span aria-hidden="true">✦</span>
          </p>
          <div className="folio end-meta">
            <small>
              © {edition.established} {edition.name}
            </small>
            <SectionLink section="front-page">Back to top</SectionLink>
          </div>
        </div>
      </footer>
    </>
  );
}
