import { useRef, useState } from "react";
import Modal from "./Modal";
import { PhotoViewer, Player } from "./Media";

// Only public, artist-approved destinations belong here. Empty fields use local previews.
const contacts = {
  whatsAppDigits: "",
  email: "",
  instagramUrl: "",
  youtubeUrl: "",
};

function channelUrl(channel, message) {
  switch (channel) {
    case "WhatsApp":
      return (
        contacts.whatsAppDigits &&
        "https://wa.me/" +
          contacts.whatsAppDigits +
          "?text=" +
          encodeURIComponent(message)
      );
    case "Email":
      return (
        contacts.email &&
        "mailto:" +
          contacts.email +
          "?subject=Enquiry%20for%20Krishana&body=" +
          encodeURIComponent(message)
      );
    case "Instagram":
      return contacts.instagramUrl;
    case "YouTube":
      return contacts.youtubeUrl;
  }
}

const icons = {
  WhatsApp: (
    <>
      <path d="M4.2 17.2a9.5 9.5 0 1 1 3.3 3L2 21.8Z" />
      <path
        fill="currentColor"
        stroke="none"
        d="M8.2 6.9c-.6.2-1.4 1.3-1.4 2.5 0 2.5 4.3 7.6 8.2 7.6 1.4 0 2.5-1 2.6-2.4 0-.3-.2-.4-.4-.5l-2.3-1.1c-.6-.3-1.1 1.1-1.6 1.2-.7.1-3.3-1.9-3.6-3.1-.1-.4 1-1 1-1.5 0-.2-.7-2.1-1.1-2.6-.2-.3-1-.3-1.4-.1Z"
      />
    </>
  ),
  Instagram: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="17.7" cy="6.4" r=".6" fill="currentColor" />
    </>
  ),
  YouTube: (
    <>
      <rect x="1.5" y="5" width="21" height="14" rx="4" />
      <path d="m10 8.6 6 3.4-6 3.4Z" fill="currentColor" stroke="none" />
    </>
  ),
  Email: (
    <>
      <rect x="2" y="4.5" width="20" height="15" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
};
function ChannelLabel({ channel }) {
  return (
    <>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      >
        {icons[channel]}
      </svg>
      {channel}
    </>
  );
}

export function Channels({
  channels,
  type = "Live performance",
  message,
  connectedOnly = false,
}) {
  const [preview, setPreview] = useState(null);
  function close() {
    setPreview(null);
  }
  const template =
    message ||
    (type === "Consultation"
      ? "Hello Krishana, I’d like to arrange a consultation. When would be a good time?"
      : "Hello Krishana, I’d like to enquire about your availability for a live bansuri performance.");
  return (
    <>
      {channels.map((channel) => {
        const url = channelUrl(channel, template);
        if (url)
          return (
            <a
              className="channel"
              href={url}
              key={channel}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ChannelLabel channel={channel} />
            </a>
          );
        if (connectedOnly) return null;
        return (
          <button
            type="button"
            key={channel}
            className="channel"
            aria-label={channel + " preview"}
            aria-haspopup="dialog"
            onClick={() => setPreview(channel)}
          >
            <ChannelLabel channel={channel} />
          </button>
        );
      })}
      {preview === "Instagram" && <PhotoViewer socialPreview onClose={close} />}
      {preview === "YouTube" && <Player socialPreview onClose={close} />}
      {(preview === "WhatsApp" || preview === "Email") && (
        <QuickMessage channel={preview} template={template} onClose={close} />
      )}
    </>
  );
}

function QuickMessage({ channel, template, onClose }) {
  const [message, setMessage] = useState(template);
  const [status, setStatus] = useState("");
  const field = useRef(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(message.trim());
      setStatus("Message copied. Nothing has been sent.");
    } catch {
      field.current.select();
      setStatus("Use your device’s Copy command to copy the selected text.");
    }
  }
  return (
    <Modal id="quick" title={channel + " enquiry"} onClose={onClose}>
      <p className="note">
        Demo only. {channel} isn’t connected. You can edit and copy this draft.
      </p>
      <label>
        Your message
        <textarea
          ref={field}
          rows="4"
          value={message}
          maxLength="2000"
          onChange={(e) => {
            setMessage(e.target.value);
            setStatus("");
          }}
        />
      </label>
      <button className="button dark" disabled={!message.trim()} onClick={copy}>
        Copy message
      </button>
      <p className="note" role="status">
        {status}
      </p>
    </Modal>
  );
}

export function ShareSite() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const field = useRef(null);
  // Share only the public page. Never include form values, fragments or query strings.
  const url = location.origin + location.pathname;
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied.");
    } catch {
      field.current.select();
      setStatus("Use your device’s Copy command to copy the selected link.");
    }
  }
  return (
    <>
      <button
        className="share-site"
        aria-haspopup="dialog"
        onClick={() => {
          setStatus("");
          setOpen(true);
        }}
      >
        Share website
      </button>
      {open && (
        <Modal
          id="share"
          title="Share this website"
          onClose={() => setOpen(false)}
        >
          <input
            aria-label="Website link"
            ref={field}
            readOnly
            value={url}
            onFocus={(e) => e.target.select()}
          />
          <div className="actions flex items-center flex-wrap">
            <button className="button dark" onClick={copy}>
              Copy link
            </button>
            <a
              href={
                "https://wa.me/?text=" +
                encodeURIComponent(document.title + "\n" + url)
              }
              className="channel"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ChannelLabel channel="WhatsApp" />
            </a>
          </div>
          <p className="note" role="status">
            {status}
          </p>
        </Modal>
      )}
    </>
  );
}
