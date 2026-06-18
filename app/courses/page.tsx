import CourseCard from "@/components/CourseCard";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Suspense } from "react";

async function getCourses() {
  if (!isSupabaseConfigured()) {
    console.log("Using mock data - configure Supabase for real data");
    return [
      { id: "1", title: "React Basics", progress: 75, icon_name: "Code", created_at: new Date().toISOString() },
      { id: "2", title: "Database Design", progress: 45, icon_name: "Database", created_at: new Date().toISOString() },
      { id: "3", title: "Fullstack Project", progress: 20, icon_name: "Rocket", created_at: new Date().toISOString() },
      { id: "4", title: "Advanced TypeScript", progress: 60, icon_name: "BookOpen", created_at: new Date().toISOString() },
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
      { id: "4", title: "Advanced TypeScript", progress: 60, icon_name: "BookOpen", created_at: new Date().toISOString() },
    ];
  }

  return data;
}

function CoursesSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="h-48 rounded-[28px] bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 animate-pulse"
        />
      ))}
    </div>
  );
}

async function CoursesList() {
  const courses = await getCourses();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

export default function CoursesPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">My Courses</h1>

      <Suspense fallback={<CoursesSkeleton />}>
        <CoursesList />
      </Suspense>
    </div>
  );
}