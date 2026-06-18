import { Settings, User, Bell, Shield, Palette } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      <div className="space-y-6">
        <div className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-6">
          <div className="flex items-center gap-4 mb-4">
            <User className="text-cyan-400" size={24} />
            <h2 className="text-xl font-semibold">Profile Settings</h2>
          </div>
          <p className="text-slate-400">Manage your personal information and preferences.</p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-6">
          <div className="flex items-center gap-4 mb-4">
            <Bell className="text-purple-400" size={24} />
            <h2 className="text-xl font-semibold">Notifications</h2>
          </div>
          <p className="text-slate-400">Configure how and when you receive notifications.</p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-6">
          <div className="flex items-center gap-4 mb-4">
            <Shield className="text-pink-400" size={24} />
            <h2 className="text-xl font-semibold">Privacy & Security</h2>
          </div>
          <p className="text-slate-400">Control your privacy settings and account security.</p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-6">
          <div className="flex items-center gap-4 mb-4">
            <Palette className="text-yellow-400" size={24} />
            <h2 className="text-xl font-semibold">Appearance</h2>
          </div>
          <p className="text-slate-400">Customize the look and feel of your dashboard.</p>
        </div>
      </div>
    </div>
  );
}