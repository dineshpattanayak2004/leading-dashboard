import SkeletonCard from "@/components/SkeletonCard";

export default function Loading() {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <div className="flex">

        {/* Sidebar Skeleton */}
        <aside className="
          w-72
          min-h-screen
          border-r
          border-white/10
          p-5
        ">
          <div className="
            h-10
            w-32
            rounded-xl
            bg-slate-800
            animate-pulse
            mb-10
          " />

          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="
                h-12
                rounded-xl
                bg-slate-800
                animate-pulse
                mb-3
              "
            />
          ))}
        </aside>

        {/* Main Content */}
        <div className="flex-1 p-8">

          <div
            className="
            grid
            gap-6

            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-4

            auto-rows-[180px]
            "
          >

            {/* Hero Skeleton */}
            <div
              className="
              lg:col-span-2
              row-span-2

              rounded-[32px]
              bg-slate-800
              animate-pulse
              "
            />

            {/* Activity Skeleton */}
            <div
              className="
              rounded-[32px]
              bg-slate-800
              animate-pulse
              "
            />

            {/* Course Cards */}
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />

          </div>
        </div>

      </div>
    </main>
  );
}