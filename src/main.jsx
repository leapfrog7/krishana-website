import { Biography, Organisers, BookingQuestions } from "./Organisers";
import { formats, biography } from "./programme";
import { Channels, ShareSite } from "./Connect";
import { Gallery, Performances } from "./Media";
import Modal from "./Modal";
import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const sections = [
  ["home", "Home"],
  ["artist", "The Artist"],
  ["performances", "Performances"],
  ["gallery", "Gallery"],
  ["organisers", "For organisers"],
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
        <a
          className="logo"
          aria-label="Krishana home"
          href="#home"
          onClick={() => setOpen(false)}
        >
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
      <div
        className="social-links flex flex-wrap items-center"
        role="group"
        aria-label="Connect with Krishana"
      >
        <Channels channels={["WhatsApp", "Instagram", "YouTube"]} />
      </div>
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
          <p>{biography[0]}</p>
          <p>{biography[1]}</p>
          <div className="profile-links flex flex-wrap items-center">
            <a href="#performances" className="text-link">
              Explore the music{" "}
              <svg aria-hidden="true">
                <use href="#arrow" />
              </svg>
            </a>
            <Biography />
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact({ type, setType, format, setFormat }) {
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
        !consultation && format && "Format: " + format,
        "From " +
          data.name.trim() +
          (data.email ? " <" + data.email + ">" : ""),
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
              {consultation
                ? "Tell us what you’d like to discuss and when you’re free."
                : "Planning a recital, festival or private gathering? Share your date and venue, even if they’re tentative."}
            </p>
            <div
              className="direct-links flex flex-wrap items-center"
              role="group"
              aria-label="Quick enquiry"
            >
              <Channels
                channels={["WhatsApp", "Email"]}
                type={type}
                message={
                  !consultation && format
                    ? "Hello Krishana, I’d like to enquire about your availability for a " +
                      format.toLowerCase() +
                      "."
                    : undefined
                }
              />
            </div>
            <p className="note">
              Demo only. You can copy a quick message or prepare a detailed
              enquiry. Nothing will be sent.
            </p>
          </div>
          <form
            id="enquiry"
            onSubmit={preview}
            className="grid grid-cols-1 min-[901px]:grid-cols-2 gap-[30px] max-[901px]:gap-x-[18px] max-[901px]:gap-y-6"
          >
            <label className={consultation ? "col-span-full" : ""}>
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
            {!consultation && (
              <label>
                Performance format
                <select
                  name="format"
                  value={format}
                  onChange={(event) => setFormat(event.target.value)}
                >
                  <option value="">Open to suggestions</option>
                  {formats.map((option) => (
                    <option key={option.name}>{option.name}</option>
                  ))}
                </select>
              </label>
            )}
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
              Email address <small>(optional)</small>
              <input
                name="email"
                type="email"
                autoComplete="email"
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
        <BookingQuestions />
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
            <Channels
              channels={["WhatsApp", "Email"]}
              connectedOnly
              message={summary}
            />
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
  // On a fresh visit the browser can resolve the fragment before React mounts.
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target?.tagName !== "SECTION") return;
    document.fonts.ready.then(() => {
      if (window.location.hash === hash)
        target.scrollIntoView({ behavior: "instant" });
    });
  }, []);
  const [type, setType] = useState("Live performance");
  const [format, setFormat] = useState("");
  const book = () => setType("Live performance");
  function enquire(selection) {
    setFormat(selection);
    book();
  }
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
        <Gallery />
        <Organisers onEnquire={enquire} />
        <Contact
          type={type}
          setType={setType}
          format={format}
          setFormat={setFormat}
        />
      </main>
      <footer className="wrap">
        <img src="assets/mark.svg" width="50" height="44" alt="" />
        <span>© Krishana</span>
        <ShareSite />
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
