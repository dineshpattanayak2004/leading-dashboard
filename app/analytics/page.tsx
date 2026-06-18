import { BarChart3, TrendingUp, Users, Clock } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-6">
          <BarChart3 className="text-cyan-400 mb-4" size={32} />
          <h3 className="text-slate-400 text-sm">Total Courses</h3>
          <p className="text-3xl font-bold mt-2">12</p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-6">
          <TrendingUp className="text-purple-400 mb-4" size={32} />
          <h3 className="text-slate-400 text-sm">Completion Rate</h3>
          <p className="text-3xl font-bold mt-2">68%</p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-6">
          <Users className="text-pink-400 mb-4" size={32} />
          <h3 className="text-slate-400 text-sm">Study Hours</h3>
          <p className="text-3xl font-bold mt-2">142</p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-6">
          <Clock className="text-yellow-400 mb-4" size={32} />
          <h3 className="text-slate-400 text-sm">Current Streak</h3>
          <p className="text-3xl font-bold mt-2">24 Days</p>
        </div>
      </div>

      <div className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Weekly Progress</h2>
        <div className="h-64 flex items-end justify-between gap-2">
          {[65, 45, 80, 55, 90, 70, 85].map((height, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-lg bg-gradient-to-t from-cyan-500 to-purple-500 opacity-80 hover:opacity-100 transition-opacity"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <div className="flex justify-between mt-2 text-sm text-slate-400">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>
        </div>
      </div>
    </div>
  );
}