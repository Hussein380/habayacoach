export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page content"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8 bg-white"
    >
      <div className="space-y-6 animate-pulse">
        <div className="h-4 w-32 rounded bg-neutral-200" />
        <div className="h-10 w-3/4 max-w-lg rounded bg-neutral-200" />
        <div className="h-5 w-2/3 max-w-xl rounded bg-neutral-100" />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="h-48 rounded-lg border border-[#E5E7EB] bg-white" />
          <div className="h-48 rounded-lg border border-[#E5E7EB] bg-white" />
          <div className="h-48 rounded-lg border border-[#E5E7EB] bg-white" />
        </div>
      </div>
    </div>
  );
}
