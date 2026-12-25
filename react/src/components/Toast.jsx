import { useEffect } from "react";

function Toast(props) {
  useEffect(() => {
    if (!props.message) return;
    const timer = setTimeout(props.onClose, 4000);
    return () => clearTimeout(timer);
  }, [props.message]);

  return (
    <div className="toast-region" role="status">
      {props.message && <div className="app-toast">{props.message}</div>}
    </div>
  );
}

export default Toast;
