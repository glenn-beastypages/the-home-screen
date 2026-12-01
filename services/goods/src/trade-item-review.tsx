import { useState } from "react";

export function useItemReview(key: string) {
  const [draft, setDraft] = useState({ key, excluded: [] as string[] });
  const excluded = draft.key === key ? draft.excluded : [];
  function toggle(id: string) {
    setDraft((previous) => {
      const ids = previous.key === key ? previous.excluded : [];
      return {
        key,
        excluded: ids.includes(id)
          ? ids.filter((it) => it !== id)
          : [...ids, id],
      };
    });
  }
  return { excluded, toggle };
}

export type ItemReview = ReturnType<typeof useItemReview>;

export function KeepItem({
  item,
  review,
}: {
  item: { id: string; title: string };
  review: ItemReview;
}) {
  const kept = !review.excluded.includes(item.id);
  return (
    <label className="keep-trade-item">
      <input
        type="checkbox"
        aria-label={"Keep " + item.title}
        checked={kept}
        onChange={() => review.toggle(item.id)}
      />
      {kept ? "Keep item" : "Removed"}
    </label>
  );
}
