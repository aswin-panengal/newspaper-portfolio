import Image from "next/image";
import { edition, frontPageDeck } from "./edition";
import { Dateline } from "./press";

function startEditionIntro() {
  const root = document.documentElement;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  const reloading = navigation?.type === "reload";
  if (motion.matches || navigation?.type === "back_forward") return;
  if (!reloading && (window.location.hash || window.scrollY)) return;

  const listeners = new AbortController();
  const { signal } = listeners;
  let stopped = false;
  let assetDeadline = 0;
  let animationDeadline = 0;

  const observer = new MutationObserver(preparePaper);
  const markupDeadline = window.setTimeout(end, 3500);

  if (reloading) {
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    scrollToFront();
    window.addEventListener("pageshow", () => {
      if (!stopped) scrollToFront();
      window.setTimeout(() => { history.scrollRestoration = previousRestoration; }, 0);
    }, { once: true });
  }

  root.dataset.editionIntro = "pending";
  observer.observe(document.body, { childList: true, subtree: true });
  preparePaper();

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" || event.key === "PageDown" || event.key === "End") end();
  }, { signal });
  window.addEventListener("scroll", () => {
    if (!reloading && window.scrollY > 0) end();
  }, { signal, passive: true });
  window.addEventListener("wheel", end, { signal, passive: true });
  window.addEventListener("touchmove", end, { signal, passive: true });
  window.addEventListener("hashchange", end, { signal });
  window.addEventListener("pagehide", end, { signal });
  document.addEventListener("focusin", end, { signal });
  motion.addEventListener("change", () => {
    if (motion.matches) end();
  }, { signal });

  function scrollToFront() {
    if (window.scrollY) window.scrollTo({ top: 0, behavior: "instant" });
  }

  function preparePaper() {
    const paper = document.getElementById("intro-sheet");
    // The fold is emitted last, after the printed front page is in the document.
    if (!paper?.querySelector(".intro-paper-finish")) return;
    observer.disconnect();
    window.clearTimeout(markupDeadline);

    const wall = document.querySelector<HTMLImageElement>(".intro-wall img");
    const stock = paper.querySelector<HTMLImageElement>(".intro-paper-stock img");
    const portrait = paper.querySelector<HTMLImageElement>(".intro-print-portrait img");
    const assets = Promise.allSettled([
      document.fonts.ready,
      wall?.decode(),
      stock?.decode(),
      portrait?.decode(),
    ]);
    const deadline = new Promise<void>((resolve) => {
      assetDeadline = window.setTimeout(resolve, 1050);
    });

    void Promise.race([assets, deadline]).then(() => {
      if (stopped) return;
      window.clearTimeout(assetDeadline);
      if (reloading) scrollToFront();

      const zoom = Math.max(
        (root.clientWidth + 24) / paper.offsetWidth,
        (window.innerHeight + 24) / paper.offsetHeight,
      ) * 1.19;
      root.style.setProperty("--intro-zoom", String(zoom));

      paper.addEventListener("animationend", (event) => {
        if (event.target === paper && event.animationName === "intro-paper") end();
      }, { signal });
      root.dataset.editionIntro = "playing";
      animationDeadline = window.setTimeout(end, 2450);
    });
  }

  function end() {
    if (stopped) return;
    stopped = true;
    observer.disconnect();
    listeners.abort();
    window.clearTimeout(markupDeadline);
    window.clearTimeout(assetDeadline);
    window.clearTimeout(animationDeadline);
    root.dataset.editionIntro = "played";
    root.style.removeProperty("--intro-zoom");
  }
}

function PrintedFrontPage({ printedAt }: { printedAt: string }) {
  const [lead] = edition.projects;

  return (
    <div id="intro-sheet" className="intro-sheet">
      <div className="intro-paper-stock">
        <Image
          src="/images/intro-newsprint.webp"
          alt=""
          fill
          sizes="(max-width: 700px) 82vw, 710px"
          loading="eager"
        />
      </div>
      <div className="intro-print-cover">
        <div className="intro-print-edition folio">
          <span>Vol. {edition.volume} — No. {edition.issue}</span>
          <Dateline printedAt={printedAt} />
          <span>{edition.location}</span>
        </div>
        <p className="intro-print-name">{edition.paper}</p>
        <div className="intro-print-index folio">
          <span>Front Page</span>
          <span>The Story</span>
          <span>Selected Work</span>
          <span>Classifieds</span>
        </div>
        <div className="intro-print-grid">
          <figure>
            <div className="photo intro-print-portrait">
              <Image src={edition.portrait.src} alt="" fill loading="eager" sizes="25vw" />
            </div>
            <figcaption>{edition.name} / Age: {edition.age}</figcaption>
          </figure>
          <div>
            <p className="intro-print-label folio rubric">Special Portfolio Edition</p>
            <p className="intro-print-headline">
              <span className="headline-highlight">Who</span> is
              <br />
              {edition.name.split(" ")[0]}?
            </p>
            <p className="intro-print-deck">{frontPageDeck}</p>
            <p className="intro-print-lede">{edition.introduction}</p>
          </div>
          <div className="intro-print-dispatch">
            <p className="intro-print-label folio">✦ The Dispatch</p>
            <div className="photo intro-print-feature">
              <Image src={lead.image.src} alt="" fill loading="eager" sizes="16vw" />
            </div>
            <p className="intro-print-story">{lead.name} takes a corner</p>
            <p>A racing break, right inside VS Code.</p>
          </div>
        </div>
      </div>
      <span className="intro-paper-finish" />
    </div>
  );
}

export function EditionIntro({ printedAt }: { printedAt: string }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: `(${startEditionIntro.toString()})();` }} />
      <div className="intro-scene" aria-hidden="true">
        <div className="intro-camera">
          <picture className="intro-wall">
            <source media="(orientation: portrait)" srcSet="/images/intro-wall-portrait.webp" />
            <Image
              src="/images/intro-wall-landscape.webp"
              alt=""
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          <PrintedFrontPage printedAt={printedAt} />
        </div>
        <div className="intro-passing-light" />
      </div>
    </>
  );
}
