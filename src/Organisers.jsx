import { useState, useRef } from "react";
import Modal from "./Modal";
import {
  biography,
  bookingQuestions,
  concerts,
  formats,
  upcomingConcerts,
} from "./programme";

function PressDownload() {
  return (
    <a
      className="press-download text-link"
      href="assets/krishana-press-kit.pdf"
      download="Krishana-Press-Kit.pdf"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6" />
      </svg>
      Download press kit
      <small>PDF</small>
    </a>
  );
}

export function Biography() {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  const copyRef = useRef(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(biography.join("\n\n"));
      setFeedback("Biography copied.");
    } catch {
      if (copyRef.current)
        window.getSelection().selectAllChildren(copyRef.current);
      setFeedback("Use your device’s Copy command to copy the biography.");
    }
  }
  return (
    <>
      <button
        className="text-link"
        aria-haspopup="dialog"
        onClick={() => {
          setFeedback("");
          setOpen(true);
        }}
      >
        Read biography
      </button>
      {open && (
        <Modal id="biography" title="Krishana" onClose={() => setOpen(false)}>
          <p className="label flex items-center gap-4">
            Hindustani Classical Bansuri Artist
          </p>
          <div ref={copyRef}>
            {biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="note">
            Preview biography for event programmes. Please confirm the wording
            with the artist before publication.
          </p>
          <div className="profile-links flex flex-wrap items-center">
            <button className="button dark" onClick={copy}>
              Copy biography
            </button>
            <PressDownload />
          </div>
          <p className="note" role="status">
            {feedback}
          </p>
        </Modal>
      )}
    </>
  );
}

export function Concerts() {
  const upcoming = upcomingConcerts(concerts);
  return (
    <section id="concerts" aria-labelledby="concerts-title">
      <div className="concert-heading flex flex-wrap items-center justify-between">
        <h3 id="concerts-title">
          Upcoming <em>concerts</em>
        </h3>
        {upcoming.length === 0 && <p>No public dates are listed yet.</p>}
        <a className="text-link" href="#organisers">
          Invite Krishana{" "}
          <svg aria-hidden="true">
            <use href="#arrow" />
          </svg>
        </a>
      </div>
      {upcoming.map((event) => (
        <div className="concert-row" key={event.startsAt + event.venue}>
          <time dateTime={event.startsAt}>
            {new Intl.DateTimeFormat("en-IN", {
              timeZone: event.timeZone || "Asia/Kolkata",
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "numeric",
              minute: "2-digit",
              timeZoneName: "short",
            }).format(new Date(event.startsAt))}
          </time>
          <span>
            {event.venue}, {event.city}
          </span>
          {event.detailsUrl?.startsWith("https://") && (
            <a
              className="text-link"
              href={event.detailsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Event details
            </a>
          )}
        </div>
      ))}
    </section>
  );
}

export function Organisers({ onEnquire }) {
  const [selected, setSelected] = useState(formats[0]);
  return (
    <section id="organisers" aria-labelledby="organisers-title">
      <div className="wrap organiser-layout grid items-center justify-between">
        <div>
          <p className="label flex items-center gap-4">For organisers</p>
          <h2 id="organisers-title">
            Plan a <em>performance</em>
          </h2>
          <fieldset className="format-switch flex">
            <legend className="sr-only">
              Explore suggested performance formats
            </legend>
            {formats.map((format) => (
              <label key={format.name}>
                <input
                  type="radio"
                  className="sr-only"
                  name="programme"
                  checked={selected === format}
                  onChange={() => setSelected(format)}
                />
                <span>{format.label}</span>
              </label>
            ))}
          </fieldset>
          <div className="format-copy" aria-live="polite">
            <h3>{selected.name}</h3>
            <p>{selected.description}</p>
            <p>{selected.prompt}</p>
          </div>
          <a
            className="text-link"
            href="#contact"
            onClick={() => onEnquire(selected.name)}
          >
            {selected.action}{" "}
            <svg aria-hidden="true">
              <use href="#arrow" />
            </svg>
          </a>
        </div>
        <div className="kit">
          <img
            src="assets/press-cover.jpg"
            alt="Cover of Krishana’s preview press kit"
            loading="lazy"
            width="794"
            height="1122"
          />
          <div>
            <PressDownload />
            <p className="note">
              Two-page preview with an artist profile, programme ideas and venue
              checklist.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BookingQuestions() {
  return (
    <section className="wrap questions grid" aria-labelledby="questions-title">
      <h2 id="questions-title">
        Booking <em>questions</em>
      </h2>
      <div>
        {bookingQuestions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
