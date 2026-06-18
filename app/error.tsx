"use client";

export default function Error({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-5">
      <h1 className="text-3xl font-bold">
        Failed To Load Dashboard
      </h1>

      <button
        onClick={() => reset()}
        className="px-5 py-2 rounded-xl bg-cyan-500"
      >
        Retry
      </button>
    </div>
  );
}