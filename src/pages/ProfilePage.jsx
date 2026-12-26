import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, LogOut, RotateCcw } from 'lucide-react';
import AppShell from '../components/AppShell.jsx';
import { usePrajna } from '../context/PrajnaContext.jsx';

export default function ProfilePage() {
  const { user, settings, updateProfile, updateSettings, resetDemoData, logout } = usePrajna();
  const navigate = useNavigate();

  const [name, setName] = useState(user.name || '');
  const [role, setRole] = useState(user.role || '');
  const [institution, setInstitution] = useState(user.institution || '');
  const [goal, setGoal] = useState(user.goal || '');
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(user.dailyGoalMinutes || 45);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || user.name,
      role: role.trim(),
      institution: institution.trim(),
      goal: goal.trim(),
      dailyGoalMinutes: Number(dailyGoalMinutes) || 30,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2600);
  };

  const handleSignOut = () => {
    logout();
    navigate('/', { replace: true });
  };

  return (
    <AppShell
      title="Profile & Settings"
      subtitle="Manage student details, adaptive preferences, and 3D rendering options"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleSave}
          className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-7 space-y-5"
        >
          <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B1426] font-display text-xl font-bold text-sky-300">
              {(name || 'S')
                .split(' ')
                .map((p) => p[0])
                .slice(0, 2)
                .join('')
                .toUpperCase()}
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1426]">{user.name}</h2>
              <p className="text-xs text-slate-500">{user.email} · Joined {user.joinedDate}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="prof-name" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Full name
              </label>
              <input
                id="prof-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-role" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Academic track
              </label>
              <input
                id="prof-role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="prof-inst" className="mb-1.5 block text-xs font-semibold text-slate-700">
              Institution
            </label>
            <input
              id="prof-inst"
              type="text"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="prof-goal" className="mb-1.5 block text-xs font-semibold text-slate-700">
              Current learning goal
            </label>
            <textarea
              id="prof-goal"
              rows={2}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="prof-mins" className="mb-1.5 block text-xs font-semibold text-slate-700">
              Daily study goal (minutes): <span className="font-mono">{dailyGoalMinutes}</span>
            </label>
            <input
              id="prof-mins"
              type="range"
              min={15}
              max={120}
              step={5}
              value={dailyGoalMinutes}
              onChange={(e) => setDailyGoalMinutes(Number(e.target.value))}
              className="prajna-slider w-full"
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
            >
              <span>Save Changes</span>
            </button>
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <Check className="h-4 w-4" />
                <span>Preferences saved</span>
              </span>
            )}
          </div>
        </form>

        <div className="lg:col-span-5 space-y-6">
          <section className="rounded-2xl border border-slate-200/90 bg-white p-6 space-y-5">
            <h3 className="font-display text-base font-bold text-[#0B1426]">
              Learning & 3D Preferences
            </h3>

            <div>
              <label htmlFor="pref-level" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Default explanation depth
              </label>
              <select
                id="pref-level"
                value={settings.defaultExplanationLevel}
                onChange={(e) =>
                  updateSettings({ defaultExplanationLevel: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#1D4ED8] focus:outline-none"
              >
                <option value="beginner">Simple & Intuitive</option>
                <option value="standard">Academic Standard</option>
                <option value="advanced">Deep Technical</option>
              </select>
            </div>

            <label className="flex items-start justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-[#0B1426]">Reduced motion mode</p>
                <p className="text-xs text-slate-500">
                  Pauses continuous 3D rotation for comfort and battery savings.
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.reducedMotion}
                onChange={(e) => updateSettings({ reducedMotion: e.target.checked })}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-[#1D4ED8]"
              />
            </label>
          </section>

          <section className="rounded-2xl border border-slate-200/90 bg-white p-6 space-y-3">
            <h3 className="font-display text-base font-bold text-[#0B1426]">Session & Data</h3>
            <p className="text-xs leading-relaxed text-slate-600">
              All records are stored locally in your browser. Reset restores the original Python Loops demonstration dataset.
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={resetDemoData}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-[#0B1426] hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset Demo Dataset</span>
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1426] px-4 py-2.5 text-xs font-semibold text-white hover:bg-red-700 transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign out</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
