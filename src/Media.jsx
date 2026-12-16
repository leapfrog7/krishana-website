import { useRef, useState } from "react";
import { Concerts } from "./Organisers";
import Modal from "./Modal";

import { tracks } from "./programme";

export function Performances() {
  const [track, setTrack] = useState(null);

  return (
    <>
      <section
        id="performances"
        className="wrap collection"
        aria-labelledby="collection-title"
      >
        <p className="label flex items-center gap-4">Watch &amp; Listen</p>
        <h2 id="collection-title">
          Selected <em>Performances</em>
        </h2>
        <div className="programme grid items-center justify-between">
          <div className="stage">
            <img
              src="assets/recital.webp"
              loading="lazy"
              alt="Illustration of a bansuri recital with tabla accompaniment"
              width="1672"
              height="941"
            />
            <button
              aria-label={"Play " + tracks[0].title}
              data-track={tracks[0].id}
              onClick={() => setTrack(tracks[0])}
            >
              <span className="circle grid place-items-center rounded-full aspect-square">
                <svg aria-hidden="true">
                  <use href="#play" />
                </svg>
              </span>
            </button>
          </div>
          <div className="tracks">
            {tracks.map(({ title, description, id }, index) => (
              <button
                key={id}
                data-track={id}
                onClick={() => setTrack(tracks[index])}
              >
                <span>
                  <strong>{title}</strong>
                  {description}
                </span>
                <svg aria-hidden="true">
                  <use href="#play" />
                </svg>
              </button>
            ))}
            {tracks.some((track) => track.demo) && (
              <p className="note">
                Demo clips use illustrative stills and synthesized audio.
              </p>
            )}
          </div>
        </div>
        <Concerts />
      </section>
      {track && <Player track={track} onClose={() => setTrack(null)} />}
    </>
  );
}

export function Player({ track = tracks[0], socialPreview = false, onClose }) {
  const [error, setError] = useState(false);
  return (
    <Modal
      id="player"
      title={socialPreview ? "YouTube preview" : track.title}
      onClose={onClose}
    >
      <video
        src={track.src}
        controls
        autoPlay
        playsInline
        onError={() => setError(true)}
        aria-label={
          track.demo
            ? track.title + " · Demo photo sequence with instrumental music"
            : track.title
        }
      />
      <div className="player-caption">
        <p role="status" className="note">
          {socialPreview && "YouTube isn’t connected. "}
          {error
            ? "This video is unavailable. Please try another selection."
            : track.demo
              ? "Demo only · Illustrative stills and synthesized audio"
              : track.description}
        </p>
        <a
          className="text-link"
          href="#contact"
          onClick={(event) => event.currentTarget.closest("dialog").close()}
        >
          Contact Krishana{" "}
          <svg aria-hidden="true">
            <use href="#arrow" />
          </svg>
        </a>
      </div>
    </Modal>
  );
}

const photos = [
  {
    file: "hall",
    caption: "From the stage",
    alt: "A seated flautist viewed from behind in the warm lights of a concert hall",
  },
  {
    file: "rehearsal",
    caption: "Before the recital",
    alt: "Black and white portrait of a musician holding a bansuri by a window",
  },
  {
    file: "flutes",
    caption: "The flute case",
    alt: "Three honey-coloured bamboo flutes in a velvet-lined case",
  },
  {
    file: "recital",
    caption: "Bansuri and tabla",
    alt: "A bansuri player with a tabla accompanist on a dimly lit stage",
  },
  {
    file: "bansuri",
    caption: "The bindings",
    alt: "Dark threads wound around a bamboo flute",
  },
  {
    file: "portrait",
    caption: "In full breath",
    alt: "A close portrait of a flautist playing with his eyes closed",
  },
];

export function Gallery() {
  const [current, setCurrent] = useState(null);
  return (
    <section id="gallery" className="wrap" aria-labelledby="gallery-title">
      <div className="gallery-heading flex flex-wrap items-center justify-between">
        <h2 id="gallery-title">
          Photo <em>gallery</em>
        </h2>
        <button className="text-link" onClick={() => setCurrent(0)}>
          View all {photos.length} photos{" "}
          <svg aria-hidden="true">
            <use href="#arrow" />
          </svg>
        </button>
      </div>
      <div className="gallery-strip grid">
        {photos.slice(0, 3).map((photo, index) => (
          <button
            key={photo.file}
            onClick={() => setCurrent(index)}
            aria-label={"Enlarge photo · " + photo.caption}
          >
            <img
              loading="lazy"
              src={"assets/" + photo.file + ".webp"}
              alt={photo.alt}
            />
          </button>
        ))}
      </div>
      <p className="note">Preview gallery · AI-generated images</p>
      {current !== null && (
        <PhotoViewer initial={current} onClose={() => setCurrent(null)} />
      )}
    </section>
  );
}

export function PhotoViewer({ initial = 0, socialPreview = false, onClose }) {
  const [index, setIndex] = useState(initial);
  const start = useRef(null);
  const photo = photos[index];
  function move(step) {
    setIndex((previous) => (previous + step + photos.length) % photos.length);
  }
  function handleKeys(event) {
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  }
  function swipe(event) {
    const point = start.current;
    start.current = null;
    if (!point || event.touches.length) return;
    const dx = event.changedTouches[0].clientX - point.clientX;
    const dy = event.changedTouches[0].clientY - point.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  }
  return (
    <Modal
      id="viewer"
      title={socialPreview ? "Instagram preview" : "Photo gallery"}
      onClose={onClose}
      onKeyDown={handleKeys}
    >
      <div
        className="viewer-photo"
        onTouchStart={(event) => {
          start.current = event.touches.length === 1 ? event.touches[0] : null;
        }}
        onTouchEnd={swipe}
      >
        <img
          key={photo.file}
          src={"assets/" + photo.file + ".webp"}
          alt={photo.alt}
        />
      </div>
      <div className="photo-nav flex items-center justify-between">
        <button aria-label="Previous photo" onClick={() => move(-1)}>
          <svg className="rotate-180" aria-hidden="true">
            <use href="#arrow" />
          </svg>
        </button>
        <p aria-live="polite" aria-atomic="true">
          {index + 1} / {photos.length} · {photo.caption}
        </p>
        <button aria-label="Next photo" onClick={() => move(1)}>
          <svg aria-hidden="true">
            <use href="#arrow" />
          </svg>
        </button>
      </div>
      <p className="note">
        {socialPreview && "Instagram isn’t connected. "}AI-generated gallery
        preview
      </p>
    </Modal>
  );
}
