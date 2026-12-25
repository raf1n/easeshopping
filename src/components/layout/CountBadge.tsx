export function CountBadge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <span
      aria-hidden
      className="absolute -right-2.5 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-ink text-white px-1 text-[11px] font-semibold"
    >
      {count}
    </span>
  );
}
