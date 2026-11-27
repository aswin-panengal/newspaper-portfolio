export function PencilMark({ shape }: { shape: "circle" | "underline" | "arrow" }) {
  const marks = {
    circle: { viewBox: "0 0 120 27", path: "M101 6C82 .9 33 .2 13 6 3 9 1 17 9 21c17 8 74 5 96 .3 14-3 17-10 9-13-4-2-10-2-15-2" },
    underline: { viewBox: "0 0 180 12", path: "M3 8c29-4 58-5 88-5 29-.2 58 .8 86 3M110 8c20-.8 40-.3 61 1" },
    arrow: { viewBox: "0 0 28 15", path: "M1 11c6 2 17 1 24-5m-8-.7 9-.8-4.1 7.8" },
  };
  const { viewBox, path } = marks[shape];

  return (
    <svg
      className={`pencil-mark pencil-${shape}`}
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={path} pathLength="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Fingerprint() {
  return (
    <svg className="portrait-fingerprint" viewBox="0 0 38 47" aria-hidden="true">
      <path d="M2 20C3 9 10 3 19 2s17 6 17 17c0 7-2 13-4 19M2 26c2-2 3-6 4-10C8 9 13 6 19 6c8-1 14 6 13 15-.3 7-3 15-7 21M3 32c4-4 5-8 6-14 1-5 5-8 10-8 6-1 10 4 10 11-1 8-4 16-9 23M5 36c4-4 7-11 8-17 .7-3 3-5 6-5 4-.2 7 3 6 8-1 8-5 15-10 22M8 40c5-5 8-12 9-20 .3-3 5-3 4 1-1 8-5 16-10 22m17 .1c6-8 8-15 9-23" />
    </svg>
  );
}

export function Paperclip({ gradientId }: { gradientId: string }) {
  return (
    <svg className="photo-paperclip" viewBox="0 0 16 35" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x2="1" y2=".26">
          <stop stopColor="#685b46" />
          <stop offset=".48" stopColor="#c0ae8b" />
          <stop offset=".72" stopColor="#8e7958" />
          <stop offset="1" stopColor="#645642" />
        </linearGradient>
      </defs>
      <path d="M12 24V8a4 4 0 0 0-8 0v20a5 5 0 0 0 10 0V10" />
      <path stroke={`url(#${gradientId})`} d="M12 23V8a4 4 0 0 0-8 0v19a5 5 0 0 0 10 0V10" />
    </svg>
  );
}

export function Envelope() {
  return (
    <svg className="contact-envelope" viewBox="0 0 34 26" aria-hidden="true">
      <path className="envelope-letter" d="M8 15V6h18v9M12 10h9" />
      <path className="envelope-body" d="M2 8h30v16H2z" />
      <path d="m2 24 11-9m19 9-11-9" />
      <path className="envelope-flap" d="m2 8 15 11L32 8" />
    </svg>
  );
}
