"use client";

import { useEffect, useState } from "react";
import { edition } from "./edition";

const localDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
});
const editionDate = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "full",
  timeZone: "Asia/Kolkata",
});
const keralaUtcOffsetMs = (5 * 60 + 30) * 60_000;
const dayLengthMs = 24 * 60 * 60_000;

export function Dateline({ printedAt }: { printedAt: string }) {
  const [date, setDate] = useState(printedAt);

  useEffect(() => {
    let timeout = 0;

    function update() {
      window.clearTimeout(timeout);
      const now = new Date();
      setDate(now.toISOString());
      const timeSinceMidnight = (now.getTime() + keralaUtcOffsetMs) % dayLengthMs;
      timeout = window.setTimeout(update, dayLengthMs - timeSinceMidnight);
    }

    function updateWhenVisible() {
      if (document.visibilityState === "visible") update();
    }

    update();
    window.addEventListener("focus", update);
    document.addEventListener("visibilitychange", updateWhenVisible);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("focus", update);
      document.removeEventListener("visibilitychange", updateWhenVisible);
    };
  }, []);

  const value = new Date(date);
  return (
    <time dateTime={localDate.format(value)}>{editionDate.format(value)}</time>
  );
}

export function ScrollReveals() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("ink-in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );

    document
      .querySelectorAll("[data-ink]")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}

const ticker = [
  "Let’s build something",
  edition.availability,
  "Get in touch",
  "Good ideas deserve good execution",
];

export function RunningPress() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <div className="press">
      <div className="press-head folio max-shell">
        <span>
          <span aria-hidden="true">✦</span> The Running Press
        </span>
        {!reduced && (
          <button
            type="button"
            aria-controls="running-type"
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? "Resume ticker" : "Pause ticker"}
          </button>
        )}
      </div>
      <div className="press-window" id="running-type">
        <p className="sr-only">{ticker.join(". ")}.</p>
        <div className="press-track" data-paused={paused} aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="press-copy" key={copy}>
              {ticker.map((item) => (
                <span key={item}>
                  {item}
                  <b>✦</b>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
