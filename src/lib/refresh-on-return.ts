type VisibilitySource = Pick<Document, "visibilityState" | "addEventListener" | "removeEventListener">;

/** Calls back whenever the page comes back into view (app switch, tab switch, screen unlock). */
export function onReturnToApp(doc: VisibilitySource, callback: () => void): () => void {
  const onChange = () => {
    if (doc.visibilityState === "visible") callback();
  };
  doc.addEventListener("visibilitychange", onChange);
  return () => doc.removeEventListener("visibilitychange", onChange);
}
