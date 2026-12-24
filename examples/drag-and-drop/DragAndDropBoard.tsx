import { useRef, useState } from "react";
import { MotionConfig, Reorder, useDragControls } from "framer-motion";

export interface BoardItem {
  id: string;
  title: string;
  priority: number;
}

type SortMode = "manual" | "title" | "priority";

function DraggableRow({
  item,
  index,
  total,
  grabbed,
  onToggleGrab,
  onMove,
  onCancelGrab,
}: {
  item: BoardItem;
  index: number;
  total: number;
  grabbed: boolean;
  onToggleGrab: () => void;
  onMove: (delta: -1 | 1) => void;
  onCancelGrab: () => void;
}) {
  const controls = useDragControls();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      onToggleGrab();
      return;
    }
    if (!grabbed) return;
    if (e.key === "ArrowUp") {
      e.preventDefault();
      onMove(-1);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      onMove(1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onCancelGrab();
    }
  };

  return (
    <Reorder.Item
      value={item}
      dragListener={false}
      dragControls={controls}
      layout
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3 ${
        grabbed
          ? "relative z-20 scale-[1.015] border-current bg-white/95 shadow-lg dark:bg-neutral-900"
          : "border-current/15 bg-transparent"
      }`}
    >
      <div className="flex items-center gap-3">
        {/* touch-action: none ONLY on the small grab handle; ignore right/middle mouse buttons */}
        <button
          type="button"
          aria-roledescription="sortable handle"
          aria-pressed={grabbed}
          aria-label={`Reorder ${item.title}, position ${index + 1} of ${total}`}
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            controls.start(e);
          }}
          onKeyDown={handleKeyDown}
          onBlur={() => {
            if (grabbed) onCancelGrab();
          }}
          className="inline-flex h-9 w-9 shrink-0 cursor-grab touch-none items-center justify-center rounded-lg border border-current/15 active:cursor-grabbing focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <span aria-hidden="true" className="text-sm leading-none opacity-70">
            ⋮⋮
          </span>
        </button>
        <span className="text-sm font-medium">{item.title}</span>
      </div>
      <span className="tabular-nums text-xs opacity-65">P{item.priority}</span>
    </Reorder.Item>
  );
}

export function DragAndDropBoard({ initialItems }: { initialItems: BoardItem[] }) {
  const [items, setItems] = useState<BoardItem[]>(initialItems);
  const [sortMode, setSortMode] = useState<SortMode>("manual");
  const [grabbedId, setGrabbedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const snapshotRef = useRef<BoardItem[]>(initialItems);
  const itemsRef = useRef<BoardItem[]>(items);
  itemsRef.current = items;

  const applySort = (mode: SortMode) => {
    setSortMode(mode);
    setGrabbedId(null);
    if (mode === "title") {
      setItems((prev) => [...prev].sort((a, b) => a.title.localeCompare(b.title)));
      setAnnouncement("Sorted alphabetically by title.");
    } else if (mode === "priority") {
      setItems((prev) => [...prev].sort((a, b) => a.priority - b.priority));
      setAnnouncement("Sorted by priority.");
    } else {
      setAnnouncement("Manual reorder mode active.");
    }
  };

  const toggleGrab = (id: string) => {
    const current = itemsRef.current;
    if (grabbedId === id) {
      const idx = current.findIndex((item) => item.id === id);
      const item = current[idx];
      setGrabbedId(null);
      if (item) {
        setAnnouncement(`Dropped ${item.title} at position ${idx + 1} of ${current.length}.`);
      }
      return;
    }
    snapshotRef.current = current;
    const idx = current.findIndex((item) => item.id === id);
    const item = current[idx];
    setSortMode("manual");
    setGrabbedId(id);
    if (item) {
      setAnnouncement(
        `Grabbed ${item.title} at position ${idx + 1} of ${current.length}. Use Arrow keys to move, Space to drop, Escape to cancel.`
      );
    }
  };

  // Pure update computed from ref outside setItems (StrictMode-safe)
  const moveItem = (id: string, delta: -1 | 1) => {
    const prev = itemsRef.current;
    const index = prev.findIndex((item) => item.id === id);
    const targetIndex = index + delta;
    if (index === -1 || targetIndex < 0 || targetIndex >= prev.length) return;
    const next = [...prev];
    const [moved] = next.splice(index, 1);
    if (!moved) return;
    next.splice(targetIndex, 0, moved);
    setItems(next);
    setAnnouncement(`Moved ${moved.title} to position ${targetIndex + 1} of ${next.length}.`);
  };

  const cancelGrab = () => {
    setItems(snapshotRef.current);
    setGrabbedId(null);
    setAnnouncement("Reorder cancelled. Restored previous order.");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-medium">Release sequence</h2>
          <div role="group" aria-label="Sort items" className="inline-flex gap-1">
            {(["manual", "title", "priority"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={sortMode === mode}
                onClick={() => applySort(mode)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  sortMode === mode ? "bg-current/15" : "opacity-65 hover:opacity-100"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <Reorder.Group
          axis="y"
          values={items}
          onReorder={(next) => {
            setSortMode("manual");
            setItems(next);
          }}
          className="space-y-2.5"
        >
          {items.map((item, idx) => (
            <DraggableRow
              key={item.id}
              item={item}
              index={idx}
              total={items.length}
              grabbed={grabbedId === item.id}
              onToggleGrab={() => toggleGrab(item.id)}
              onMove={(delta) => moveItem(item.id, delta)}
              onCancelGrab={cancelGrab}
            />
          ))}
        </Reorder.Group>

        <div aria-live="polite" className="sr-only">
          {announcement}
        </div>
      </div>
    </MotionConfig>
  );
}
