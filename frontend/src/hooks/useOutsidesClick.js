import { useEffect, useRef } from "react";

export default function useOutsidesClick(handler, listenCapturing = true) {
  // for click(close modal) outside modal...
  const ref = useRef();

  // for understand which part of Dom clcik...
  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        handler();
      }
    }
    document.addEventListener("click", handleClick, listenCapturing);
    
    // cleanUp sudeeffect....
    return () =>
      document.removeEventListener("click", handleClick, listenCapturing);
  }, [handler, listenCapturing]);
  return ref;
}
