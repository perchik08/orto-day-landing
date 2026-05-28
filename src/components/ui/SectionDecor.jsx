export default function SectionDecor({ warm = false } = {}) {
  return (
    <>
      <div
        className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-primary/20 opacity-40 blur-[90px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 top-1/3 h-64 w-64 rounded-full bg-secondary/20 opacity-35 blur-[100px]"
        aria-hidden
      />
      {warm && (
        <div
          className="pointer-events-none absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-warm/25 opacity-30 blur-[80px]"
          aria-hidden
        />
      )}
    </>
  );
}
