import { useEffect, useRef } from "react";

function Modal(props) {
  const dialog = useRef(null);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  const content = (
    <>
      <div className="dialog-heading">
        <div>
          <p className="eyebrow">{props.eyebrow}</p>
          <h2>{props.title}</h2>
        </div>
        <button
          className="icon-button"
          type="button"
          aria-label="Close dialog"
          onClick={props.onClose}
        >
          <i className="bi bi-x-lg"></i>
        </button>
      </div>
      {props.children}
    </>
  );

  return (
    <dialog
      className={"app-dialog " + (props.className || "")}
      ref={dialog}
      onClose={props.onClose}
    >
      {props.onSubmit ? <form onSubmit={props.onSubmit}>{content}</form> : content}
    </dialog>
  );
}

export default Modal;