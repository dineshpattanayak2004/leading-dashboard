import HeroCard from "@/components/HeroCard";
import CourseCard from "@/components/CourseCard";
import ActivityCard from "@/components/ActivityCard";
import Sidebar from "@/components/Sidebar";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Suspense } from "react";

async function getCourses() {
  if (!isSupabaseConfigured()) {
    console.log("Using mock data - configure Supabase for real data");
    return [
      { id: "1", title: "React Basics", progress: 75, icon_name: "Code", created_at: new Date().toISOString() },
      { id: "2", title: "Database Design", progress: 45, icon_name: "Database", created_at: new Date().toISOString() },
      { id: "3", title: "Fullstack Project", progress: 20, icon_name: "Rocket", created_at: new Date().toISOString() },
    ];
  }

  const { data, error } = await supabase!
    .from("courses")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    console.log("Using mock data - configure Supabase for real data");
    return [
      { id: "1", title: "React Basics", progress: 75, icon_name: "Code", created_at: new Date().toISOString() },
      { id: "2", title: "Database Design", progress: 45, icon_name: "Database", created_at: new Date().toISOString() },
      { id: "3", title: "Fullstack Project", progress: 20, icon_name: "Rocket", created_at: new Date().toISOString() },
    ];
  }

  return data;
}

function CoursesSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="h-48 rounded-[28px] bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 animate-pulse"
        />
      ))}
    </div>
  );
}

async function CoursesSection() {
  const courses = await getCourses();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {courses.map((course, index) => (
        <CourseCard
          key={course.id}
          title={course.title}
          progress={course.progress}
          icon_name={course.icon_name}
          index={index}
        />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen bg-[#050816] text-white">
      <Sidebar />

      <main className="flex-1 p-8">
        <HeroCard />

        <Suspense fallback={<CoursesSkeleton />}>
          <CoursesSection />
        </Suspense>

        <div className="mt-8">
          <ActivityCard />
        </div>
      </main>
    </div>
  );
}