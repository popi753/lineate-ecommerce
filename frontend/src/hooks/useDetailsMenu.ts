import { useEffect, useRef } from "react";

export default function useDetailsMenu() {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const details = detailsRef.current;
      if (details && details.open && !details.contains(event.target as Node)) {
        details.open = false;
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return detailsRef;
}
