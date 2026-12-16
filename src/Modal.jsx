import { useEffect, useRef } from "react";
export default function Modal({ id, title, onClose, onKeyDown, children }) {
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
      onKeyDown={onKeyDown}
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
