import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";

export interface UndoItem {
  id: string;
  title: string;
  meta: string;
}

interface HistoryState {
  past: UndoItem[][];
  present: UndoItem[];
  future: UndoItem[][];
}

const UNDO_WINDOW_MS = 5500;

export function AnimatedUndoList({ initialItems }: { initialItems: UndoItem[] }) {
  const [history, setHistory] = useState<HistoryState>({
    past: [],
    present: initialItems,
    future: [],
  });
  const [restoredId, setRestoredId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ token: number; label: string } | null>(null);
  const [statusMessage, setStatusMessage] = useState("");

  const historyRef = useRef<HistoryState>(history);
  historyRef.current = history;

  const undoBtnRef = useRef<HTMLButtonElement>(null);
  const tokenRef = useRef(0);
  const toastTimerRef = useRef<number | undefined>(undefined);
  const highlightTimerRef = useRef<number | undefined>(undefined);

  const clearTimers = useCallback(() => {
    window.clearTimeout(toastTimerRef.current);
    window.clearTimeout(highlightTimerRef.current);
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  // All side effects (timers, refs, sibling setState) happen OUTSIDE state updaters (StrictMode-safe)
  const removeItem = useCallback((id: string) => {
    const prev = historyRef.current;
    const target = prev.present.find((item) => item.id === id);
    if (!target) return;

    const next = prev.present.filter((item) => item.id !== id);
    setHistory({
      past: [...prev.past.slice(-19), prev.present],
      present: next,
      future: [],
    });

    const isMac =
      typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
    const shortcutLabel = isMac ? "Command+Z" : "Control+Z";

    const nextToken = ++tokenRef.current;
    window.clearTimeout(toastTimerRef.current);
    setToast({ token: nextToken, label: `Removed “${target.title}”` });
    setStatusMessage(`Removed ${target.title}. Press Undo or ${shortcutLabel} to restore.`);

    toastTimerRef.current = window.setTimeout(() => {
      if (tokenRef.current === nextToken) setToast(null);
    }, UNDO_WINDOW_MS);

    // Move focus predictably to Undo so removing an item never drops focus to <body>
    requestAnimationFrame(() => undoBtnRef.current?.focus());
  }, []);

  const undo = useCallback(() => {
    const prev = historyRef.current;
    if (prev.past.length === 0) return;
    const previous = prev.past[prev.past.length - 1];
    if (!previous) return;

    setHistory({
      past: prev.past.slice(0, -1),
      present: previous,
      future: [prev.present, ...prev.future.slice(0, 19)],
    });

    const restored = previous.find(
      (item) => !prev.present.some((cur) => cur.id === item.id)
    );

    if (restored) {
      setRestoredId(restored.id);
      setStatusMessage(`Restored ${restored.title}.`);
      window.clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = window.setTimeout(() => setRestoredId(null), 900);
    } else {
      setStatusMessage("Undid last change.");
    }

    window.clearTimeout(toastTimerRef.current);
    setToast(null);
    requestAnimationFrame(() => undoBtnRef.current?.focus());
  }, []);

  const redo = useCallback(() => {
    const prev = historyRef.current;
    if (prev.future.length === 0) return;
    const next = prev.future[0];
    if (!next) return;

    setHistory({
      past: [...prev.past.slice(-19), prev.present],
      present: next,
      future: prev.future.slice(1),
    });
    setStatusMessage("Redid change.");
  }, []);

  // Global keyboard shortcuts (skips text inputs so native browser editing undo stays intact)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [undo, redo]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative mx-auto max-w-xl">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-medium">Curation queue</h2>
          <div className="flex items-center gap-2">
            <button
              ref={undoBtnRef}
              type="button"
              disabled={history.past.length === 0}
              onClick={undo}
              className="rounded-full border border-current/20 px-3.5 py-1.5 text-xs font-medium disabled:opacity-35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Undo
            </button>
            <button
              type="button"
              disabled={history.future.length === 0}
              onClick={redo}
              className="rounded-full border border-current/20 px-3.5 py-1.5 text-xs font-medium disabled:opacity-35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Redo
            </button>
          </div>
        </div>

        {history.present.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-current/20 p-6 text-center text-sm opacity-75">
            Queue is empty. Use Undo to restore removed items.
          </p>
        ) : (
          <ul className="divide-y divide-current/15">
            <AnimatePresence initial={false}>
              {history.present.map((item) => {
                const isRestored = item.id === restoredId;
                return (
                  <motion.li
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      backgroundColor: isRestored
                        ? "rgba(255, 75, 22, 0.12)"
                        : "rgba(255, 75, 22, 0)",
                    }}
                    exit={{ opacity: 0, x: -16, transition: { duration: 0.18 } }}
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="flex items-center justify-between gap-4 rounded-lg px-2 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-xs opacity-65">{item.meta}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="rounded-full px-3 py-1.5 text-xs font-medium opacity-75 hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      Remove
                    </button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        )}

        {/* Single live region avoids duplicate announcements alongside toast */}
        <div role="status" aria-live="polite" className="sr-only">
          {statusMessage}
        </div>

        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.token}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-50 w-[min(92vw,24rem)] -translate-x-1/2 overflow-hidden rounded-2xl bg-neutral-950 text-white shadow-xl"
            >
              <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                <span className="truncate">{toast.label}</span>
                <button
                  type="button"
                  onClick={undo}
                  className="shrink-0 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Undo
                </button>
              </div>
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: UNDO_WINDOW_MS / 1000, ease: "linear" }}
                style={{ transformOrigin: "left center" }}
                className="h-0.5 w-full bg-white/65 motion-reduce:hidden"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
