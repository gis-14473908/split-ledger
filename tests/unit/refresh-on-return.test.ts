import { describe, expect, it, vi } from "vitest";
import { onReturnToApp } from "@/lib/refresh-on-return";

function fakeDocument() {
  const doc = Object.assign(new EventTarget(), { visibilityState: "visible" as DocumentVisibilityState });
  const change = (state: DocumentVisibilityState) => {
    doc.visibilityState = state;
    doc.dispatchEvent(new Event("visibilitychange"));
  };
  return { doc, change };
}

describe("onReturnToApp", () => {
  it("calls back when the page becomes visible again", () => {
    const { doc, change } = fakeDocument();
    const callback = vi.fn();
    onReturnToApp(doc, callback);

    change("hidden");
    expect(callback).not.toHaveBeenCalled();
    change("visible");
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("stops calling back after unsubscribing", () => {
    const { doc, change } = fakeDocument();
    const callback = vi.fn();
    const stop = onReturnToApp(doc, callback);

    stop();
    change("hidden");
    change("visible");
    expect(callback).not.toHaveBeenCalled();
  });
});
