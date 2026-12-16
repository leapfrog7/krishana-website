import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const sections = [
  ["home", "Home"],
  ["artist", "The Artist"],
  ["performances", "Performances"],
  ["contact", "Contact"],
];
function Header({ onBook }) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const header = useRef(null),
    toggle = useRef(null);
  useEffect(() => {
    function mark() {
      const atEnd =
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 2;
      const current = sections.findLast(
        ([id]) =>
          document.getElementById(id).getBoundingClientRect().top <=
          innerHeight * 0.35,
      );
      setActive(atEnd ? "contact" : (current?.[0] ?? "home"));
    }
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", mark);
    return () => {
      window.removeEventListener("scroll", mark);
      window.removeEventListener("resize", mark);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    header.current.querySelector("nav a").focus({ preventScroll: true });
    function outside(e) {
      if (!header.current.contains(e.target)) setOpen(false);
    }
    function escape(e) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      }
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("focusin", outside);
    document.addEventListener("click", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("click", outside);
    };
  }, [open]);
  return (
    <header ref={header} className="sticky top-0 z-3 bg-ivory">
      <div className="wrap flex items-center justify-between h-[calc(var(--header)-1px)]">
        <a className="logo" aria-label="Krishana home" href="#home">
          <img src="assets/mark.svg" width="68" height="58" alt="" />
        </a>
        <nav id="navigation" aria-label="Main" className={open ? "open" : ""}>
          {sections.map(([id, title]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {title}
            </a>
          ))}
        </nav>
        <a
          className="button booking-link"
          href="#contact"
          data-book=""
          onClick={() => {
            setOpen(false);
            onBook();
          }}
        >
          Book a Performance{" "}
          <svg className="diagonal" aria-hidden="true">
            <use href="#arrow" />
          </svg>
        </a>
        <button
          className="menu"
          aria-label="Toggle navigation"
          ref={toggle}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="navigation"
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
function Hero({ onBook }) {
  return (
    <section
      id="home"
      className="wrap hero relative grid items-center justify-between"
      aria-labelledby="name"
    >
      <div className="intro">
        <p className="label flex items-center gap-4">
          Hindustani Classical Bansuri Artist
        </p>
        <h1 id="name">Krishana</h1>
        <svg
          className="flute"
          viewBox="0 0 216 18"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <rect x="1" y="3" width="214" height="12" rx="1.5" />
          <path d="M1 12.5h214M3 5h212" opacity=".48" />
          <path
            strokeWidth="2"
            d="M5 3v12m4-12v12m5-12v12m21-12v12m4-12v12m120-12v12m4-12v12m36-12v12m5-12v12m6-12v12"
          />
          <path
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="1 13"
            d="M71 8h73"
          />
          <ellipse cx="185" cy="8" rx="4" ry="2.4" fill="currentColor" />
        </svg>
        <p className="tagline">Where Breath Becomes Melody</p>
        <div className="actions flex items-center max-[761px]:flex-wrap">
          <a
            className="button dark"
            href="#contact"
            data-book=""
            onClick={onBook}
          >
            Book a Performance{" "}
            <svg className="diagonal" aria-hidden="true">
              <use href="#arrow" />
            </svg>
          </a>
          <a className="listen" href="#performances">
            <span className="circle grid place-items-center rounded-full aspect-square">
              <svg aria-hidden="true">
                <use href="#play" />
              </svg>
            </span>
            Watch &amp; Listen
          </a>
        </div>
      </div>
      <div className="portrait">
        <img
          fetchPriority="high"
          src="assets/portrait.webp"
          alt="Illustrative portrait of a musician playing a bamboo bansuri with his eyes closed"
          width="1254"
          height="1254"
        />
      </div>
      <a className="scroll" href="#artist">
        <svg aria-hidden="true">
          <use href="#arrow" />
        </svg>
        Scroll to explore
      </a>
    </section>
  );
}
function Artist() {
  return (
    <section
      id="artist"
      className="bg-parchment"
      aria-labelledby="artist-title"
    >
      <div className="wrap bio grid items-center justify-between">
        <img
          src="assets/bansuri.webp"
          loading="lazy"
          width="1536"
          height="1024"
          alt="Detail of the bamboo grain and thread bindings of a bansuri"
        />
        <div>
          <p className="label flex items-center gap-4">The Artist</p>
          <h2 id="artist-title">
            Krishana <em>&amp; the bansuri</em>
          </h2>
          <p>
            Krishana is a Hindustani classical musician whose instrument is the
            bansuri, a flute made from a single length of bamboo.
          </p>
          <p>
            Listen for the way a single breath can carry a note into the next.
            In the unhurried opening of a raga, these small turns of pitch begin
            to reveal the character of the music.
          </p>
          <a href="#performances" className="text-link">
            Explore the music{" "}
            <svg aria-hidden="true">
              <use href="#arrow" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

function Modal({ id, title, onClose, children }) {
  const dialog = useRef(null);
  useEffect(() => {
    dialog.current.showModal();
  }, []);
  function dismissBackdrop(e) {
    const box = e.currentTarget.getBoundingClientRect();
    if (
      e.clientX < box.left ||
      e.clientX > box.right ||
      e.clientY < box.top ||
      e.clientY > box.bottom
    )
      dialog.current.close();
  }
  return (
    <dialog
      id={id}
      ref={dialog}
      aria-labelledby={id + "-title"}
      onClose={onClose}
      onClick={dismissBackdrop}
    >
      <div className="dialog-bar">
        <h3 id={id + "-title"}>{title}</h3>
        <button aria-label="Close" onClick={() => dialog.current.close()}>
          <svg aria-hidden="true">
            <use href="#close" />
          </svg>
        </button>
      </div>
      {children}
    </dialog>
  );
}

const tracks = [
  { id: 1, title: "Evening recital", description: "Bansuri & tabla" },
  { id: 2, title: "A quiet alap", description: "Solo bansuri" },
  { id: 3, title: "Morning melody", description: "Chamber session" },
];
function Performances() {
  const [track, setTrack] = useState(null);
  const [error, setError] = useState(false);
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
              aria-label="Play Evening recital"
              data-track="1"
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
            <p className="note">
              Demo programme with illustrative stills and synthesized audio.
            </p>
          </div>
        </div>
      </section>
      {track && (
        <Modal
          id="player"
          title={track.title}
          onClose={() => {
            setTrack(null);
            setError(false);
          }}
        >
          <video
            src={"assets/sample-" + track.id + ".mp4"}
            controls
            autoPlay
            playsInline
            onError={() => setError(true)}
            aria-label="Demo photo sequence with instrumental music"
          />
          <p role="status" className="note">
            {error
              ? "This sample is unavailable. Please try another selection."
              : "Demo only · Illustrative stills and synthesized audio"}
          </p>
        </Modal>
      )}
    </>
  );
}

function Contact({ type, setType }) {
  const [summary, setSummary] = useState("");
  const [status, setStatus] = useState("");
  const text = useRef(null);
  const consultation = type === "Consultation";
  const now = new Date();
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  function preview(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (!data.message.trim()) {
      form.elements.message.setCustomValidity(
        "Please include a short message.",
      );
      form.reportValidity();
      return;
    }
    setSummary(
      [
        type + " enquiry",
        "From " + data.name.trim() + " <" + data.email + ">",
        data.date && "Preferred date: " + data.date,
        data.location.trim() && "Location: " + data.location.trim(),
      ]
        .filter(Boolean)
        .join("\n") +
        "\n\n" +
        data.message.trim(),
    );
    setStatus("Demo preview. Nothing has been sent.");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setStatus("Enquiry copied. Nothing has been sent.");
    } catch {
      if (text.current) window.getSelection().selectAllChildren(text.current);
      setStatus("Use your device’s Copy command to copy the selected text.");
    }
  }
  return (
    <>
      <section
        id="contact"
        className="bg-parchment"
        aria-labelledby="contact-title"
      >
        <div className="wrap enquiries grid items-start justify-between">
          <div>
            <p className="label flex items-center gap-4">Contact</p>
            <h2 id="contact-title">
              Bookings &amp; <em>consultations</em>
            </h2>
            <p>
              For a concert or private gathering, share the occasion, venue and
              preferred date. For a consultation, let us know what you’d like to
              discuss.
            </p>
            <p className="address">bookings@example.com</p>
            <p className="note">
              Demo address. You can preview and copy your enquiry here. Nothing
              will be sent.
            </p>
          </div>
          <form
            id="enquiry"
            onSubmit={preview}
            className="grid grid-cols-1 min-[901px]:grid-cols-2 gap-[30px] max-[901px]:gap-x-[18px] max-[901px]:gap-y-6"
          >
            <label className="col-span-full">
              Enquiry type
              <select
                name="type"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option>Live performance</option>
                <option>Consultation</option>
              </select>
            </label>
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                required
                maxLength="100"
                pattern=".*\S.*"
              />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength="254"
              />
            </label>
            <label>
              Preferred date <small>(optional)</small>
              <input type="date" name="date" min={today} />
            </label>
            <label>
              <span id="place">
                {consultation ? "City or online" : "City or venue"}
              </span>{" "}
              <small>(optional)</small>
              <input name="location" maxLength="160" />
            </label>
            <label className="col-span-full">
              <span id="details">
                {consultation
                  ? "What would you like to discuss?"
                  : "Tell us about the event"}
              </span>
              <textarea
                onChange={(e) => e.target.setCustomValidity("")}
                name="message"
                rows="3"
                maxLength="2000"
                required
              ></textarea>
            </label>
            <button type="submit" className="button dark col-span-full">
              Preview enquiry{" "}
              <svg aria-hidden="true">
                <use href="#arrow" />
              </svg>
            </button>
          </form>
        </div>
      </section>
      {summary && (
        <Modal id="draft" title="Your enquiry" onClose={() => setSummary("")}>
          <p id="summary" ref={text}>
            {summary}
          </p>
          <p role="status" className="note">
            {status}
          </p>
          <div className="actions flex items-center flex-wrap">
            <button className="button dark" id="copy" onClick={copy}>
              Copy enquiry
            </button>
            <button
              className="text-link"
              onClick={(e) => e.currentTarget.closest("dialog").close()}
            >
              Edit details
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}

function App() {
  const [type, setType] = useState("Live performance");
  const book = () => setType("Live performance");
  return (
    <>
      <svg
        className="symbols"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <symbol id="arrow" viewBox="0 0 24 24">
          <path
            d="M2 12h19m-7-7 7 7-7 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </symbol>
        <symbol id="play" viewBox="0 0 20 20">
          <path d="M5 2 18 10 5 18Z" fill="currentColor" />
        </symbol>
        <symbol id="close" viewBox="0 0 24 24">
          <path
            d="m4 4 16 16M20 4 4 20"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </symbol>
      </svg>
      <a className="skip" href="#home">
        Skip to content
      </a>
      <Header onBook={book} />
      <main>
        <Hero onBook={book} />
        <Artist />
        <Performances />
        <Contact type={type} setType={setType} />
      </main>
      <footer className="wrap">
        <img src="assets/mark.svg" width="50" height="44" alt="" />
        <span>© Krishana</span>
        <a href="#home">
          Back to top{" "}
          <svg aria-hidden="true">
            <use href="#arrow" />
          </svg>
        </a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
