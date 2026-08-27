import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { KeyRound, LogOut, Mail, Moon, Palette, Save, Settings as SettingsIcon, Sun, User } from "lucide-react";
import userApi from "../api/userApi";
import { useTask } from "../context/TaskContext";
import { useTheme } from "../context/ThemeContext";

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user")) || {};
  } catch {
    return {};
  }
}

// Small inline status line shared by the forms.
function StatusMessage({ message }) {
  if (!message) return null;
  const isError = message.type === "error";
  return (
    <p className={`mt-2 text-xs ${isError ? "text-red-500" : "text-[#2d5a3d]"}`}>{message.text}</p>
  );
}

export default function Settings() {
  const navigate = useNavigate();
  const { dark, toggleDark } = useTheme();
  const { userName, setUserName } = useTask();

  const storedUser = readStoredUser();
  const email = storedUser.email || "";

  const [name, setName] = useState(userName);
  const [profileMsg, setProfileMsg] = useState(null);
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState(null);
  const [savingPassword, setSavingPassword] = useState(false);

  const inputClass = `w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:border-[#2d5a3d] focus:ring-4 focus:ring-[#2d5a3d]/10 ${dark ? "border-slate-700 bg-slate-800 text-slate-100" : "border-stone-300 bg-white text-stone-800"}`;
  const labelClass = `mb-1.5 block text-xs font-semibold uppercase tracking-wider ${dark ? "text-slate-400" : "text-stone-500"}`;
  const cardClass = `rounded-2xl border p-5 shadow-sm ${dark ? "border-slate-800 bg-slate-900" : "border-stone-200 bg-white"}`;
  const cardTitleClass = `flex items-center gap-2 font-serif text-lg font-semibold ${dark ? "text-slate-100" : "text-stone-800"}`;
  const saveBtnClass = "flex items-center gap-2 rounded-lg bg-[#2d5a3d] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40";

  const handleProfileSave = async (event) => {
    event.preventDefault();
    setProfileMsg(null);
    const trimmed = name.trim();
    if (!trimmed) {
      setProfileMsg({ type: "error", text: "Name can't be empty." });
      return;
    }
    setSavingProfile(true);
    try {
      const res = await userApi.patch("/me", { name: trimmed });
      localStorage.setItem("user", JSON.stringify({ ...readStoredUser(), name: res.data.name }));
      setUserName(res.data.name);
      setName(res.data.name);
      setProfileMsg({ type: "success", text: "Profile updated." });
    } catch (error) {
      setProfileMsg({ type: "error", text: error.response?.data?.message || "Update failed. Please try again." });
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSave = async (event) => {
    event.preventDefault();
    setPasswordMsg(null);
    if (newPassword.length < 6) {
      setPasswordMsg({ type: "error", text: "New password must be at least 6 characters." });
      return;
    }
    setSavingPassword(true);
    try {
      await userApi.patch("/me/password", { currentPassword, newPassword });
      setCurrentPassword("");
      setNewPassword("");
      setPasswordMsg({ type: "success", text: "Password updated." });
    } catch (error) {
      setPasswordMsg({ type: "error", text: error.response?.data?.message || "Update failed. Please try again." });
    } finally {
      setSavingPassword(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 md:px-6 lg:py-10">
      <div className="mb-7 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1a2332] text-white"><SettingsIcon size={20} /></span>
        <div>
          <h1 className={`font-serif text-3xl font-bold tracking-tight ${dark ? "text-slate-100" : "text-stone-800"}`}>Settings</h1>
          <p className={`mt-0.5 text-sm ${dark ? "text-slate-400" : "text-stone-500"}`}>Manage your profile, password, and appearance.</p>
        </div>
      </div>

      <div className="space-y-5">
        {/* Profile */}
        <form onSubmit={handleProfileSave} className={cardClass}>
          <h2 className={cardTitleClass}><User size={18} className="text-[#2d5a3d]" /> Profile</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>Display name</label>
              <input id="name" type="text" value={name} onChange={(event) => setName(event.target.value)} className={inputClass} />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>Email</label>
              <div className="relative">
                <Mail size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input id="email" type="email" value={email} readOnly disabled className={`${inputClass} cursor-not-allowed pl-9 opacity-70`} />
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <button type="submit" disabled={savingProfile} className={saveBtnClass}><Save size={15} /> {savingProfile ? "Saving…" : "Save changes"}</button>
            <StatusMessage message={profileMsg} />
          </div>
        </form>

        {/* Change password */}
        <form onSubmit={handlePasswordSave} className={cardClass}>
          <h2 className={cardTitleClass}><KeyRound size={18} className="text-[#2d5a3d]" /> Change password</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="currentPassword" className={labelClass}>Current password</label>
              <input id="currentPassword" type="password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} placeholder="••••••••" required className={inputClass} />
            </div>
            <div>
              <label htmlFor="newPassword" className={labelClass}>New password</label>
              <input id="newPassword" type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="At least 6 characters" required minLength={6} className={inputClass} />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <button type="submit" disabled={savingPassword} className={saveBtnClass}><Save size={15} /> {savingPassword ? "Updating…" : "Update password"}</button>
            <StatusMessage message={passwordMsg} />
          </div>
        </form>

        {/* Appearance */}
        <div className={cardClass}>
          <h2 className={cardTitleClass}><Palette size={18} className="text-[#2d5a3d]" /> Appearance</h2>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <p className={`text-sm font-medium ${dark ? "text-slate-100" : "text-stone-800"}`}>Dark mode</p>
              <p className={`text-xs ${dark ? "text-slate-400" : "text-stone-500"}`}>Switch between light and dark themes.</p>
            </div>
            <button type="button" onClick={toggleDark} aria-label="Toggle dark mode" className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium transition ${dark ? "border-slate-700 bg-slate-800 text-amber-300" : "border-stone-200 bg-stone-100 text-stone-600"}`}>
              {dark ? <Sun size={16} /> : <Moon size={16} />}
              {dark ? "Light" : "Dark"}
            </button>
          </div>
        </div>

        {/* Account */}
        <div className={cardClass}>
          <h2 className={cardTitleClass}><LogOut size={18} className="text-red-500" /> Account</h2>
          <div className="mt-4 flex items-center justify-between">
            <p className={`text-sm ${dark ? "text-slate-400" : "text-stone-500"}`}>Sign out of Lyst on this device.</p>
            <button type="button" onClick={logout} className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition ${dark ? "border-red-900/50 text-red-300 hover:bg-red-950/40" : "border-red-200 text-red-600 hover:bg-red-50"}`}>
              <LogOut size={15} /> Log out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
