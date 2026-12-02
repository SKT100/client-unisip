
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import LiquidLoader from "../ui/LiquidLoader";

export default function AppShell({ children }) {
  const location = useLocation();
  const previousPath = useRef(location.pathname);

  const [loaderState, setLoaderState] = useState({
    mode: "initial",
    key: 0,
  });

  useEffect(() => {
    if (previousPath.current !== location.pathname) {
      previousPath.current = location.pathname;

      setLoaderState((prev) => ({
        mode: "transition",
        key: prev.key + 1,
      }));
    }
  }, [location.pathname]);

  return (
    <>
      <LiquidLoader
        mode={loaderState.mode}
        triggerKey={loaderState.key}
      />
      {children}
    </>
  );
}
