import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Lock,
  Mail,
  Moon,
  Sparkles,
  Sun,
  User,
  UserPlus,
} from "lucide-react";
import { useCampus } from "../context/CampusContext";
import { Button, Modal, cls } from "./UI";

export function AuthScreen() {
  const { login, register, resetPassword, departments, dark, setDark, notify } =
    useCampus();

  const [mode, setMode] = useState("login"); // "login" | "register"
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const [regForm, setRegForm] = useState({
    name: "",
    roll: "",
    email: "",
    department: departments[3]?.title || "Artificial Intelligence and Data Science",
    year: "First Year",
    section: "A",
    role: "Student",
    password: "",
    confirmPassword: "",
  });

  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotForm, setForgotForm] = useState({
    roll: "",
    email: "",
    newPassword: "",
  });
  const [forgotError, setForgotError] = useState("");

  function handleLoginSubmit(e) {
    e.preventDefault();
    setError("");
    const res = login(identifier, password, rememberMe);
    if (!res.ok) setError(res.error);
  }

  function handleRegisterSubmit(e) {
    e.preventDefault();
    setError("");
    const res = register(regForm);
    if (!res.ok) setError(res.error);
  }

  function handleQuickDemo(email, pass) {
    setMode("login");
    setError("");
    setIdentifier(email);
    setPassword(pass);
    login(email, pass, true);
  }

  function handleForgotSubmit(e) {
    e.preventDefault();
    setForgotError("");
    const res = resetPassword(
      forgotForm.roll,
      forgotForm.email,
      forgotForm.newPassword
    );
    if (!res.ok) {
      setForgotError(res.error);
      return;
    }
    setForgotOpen(false);
    setIdentifier(forgotForm.email);
    setPassword("");
    setForgotForm({ roll: "", email: "", newPassword: "" });
  }

  return (
    <div className={dark ? "dark" : ""}>
      <div className="bg-soft flex min-h-screen items-center justify-center p-4 text-slate-900 transition-colors dark:text-white lg:p-8">
        <button
          type="button"
          onClick={() => {
            setDark(!dark);
            notify(!dark ? "Dark mode enabled" : "Light mode enabled");
          }}
          className="fixed right-5 top-5 z-20 rounded-2xl bg-slate-950 p-3 text-white shadow-lg dark:bg-amber-400 dark:text-slate-950"
          title="Toggle theme"
        >
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-slate-200/80 bg-white/85 shadow-2xl backdrop-blur-2xl dark:border-slate-800 dark:bg-slate-900/90 lg:grid-cols-12"
        >
          {/* Left Hero Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 p-8 text-white lg:col-span-5">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/15 blur-xl" />
            <div className="absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-amber-300/25 blur-xl" />

            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20 text-2xl backdrop-blur">
                  🎓
                </div>
                <div>
                  <h1 className="text-2xl font-black">Akshaya</h1>
                  <p className="text-sm font-bold text-cyan-100">Campus360 Portal</p>
                </div>
              </div>

              <h2 className="mt-8 text-3xl font-black leading-tight">
                Your Smart Campus Companion.
              </h2>
              <p className="mt-3 text-sm font-medium text-white/85">
                Sign in to manage your CGPA, join departments and student clubs,
                register for events, check placements, and access study resources.
              </p>

              <div className="mt-6 space-y-3 text-sm font-bold">
                {[
                  [GraduationCap, "Calculate & save semester CGPA"],
                  [Building2, "Explore, add & join campus departments"],
                  [Sparkles, "Join clubs, events & placement drives"],
                ].map(([Icon, text]) => (
                  <div
                    key={text}
                    className="flex items-center gap-3 rounded-2xl bg-white/15 px-4 py-2.5 backdrop-blur"
                  >
                    <Icon size={18} />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-8 rounded-2xl bg-slate-950/25 p-4 backdrop-blur">
              <p className="text-xs font-black uppercase tracking-wider text-cyan-200">
                Quick Demo Account
              </p>
              <div className="mt-3 space-y-2">
                <button
                  type="button"
                  onClick={() =>
                    handleQuickDemo("717824i303@akshaya.edu", "akshaya123")
                  }
                  className="flex w-full items-center justify-between rounded-xl bg-white/15 px-3 py-2 text-left text-xs font-bold transition hover:bg-white/25"
                >
                  <div>
                    <p className="font-black">Akshaya (Student · 717824I303)</p>
                    <p className="text-white/80">717824i303@akshaya.edu / akshaya123</p>
                  </div>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="p-8 lg:col-span-7">
            <div className="mb-6 flex rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
                className={cls(
                  "flex-1 rounded-xl py-2.5 text-sm font-black transition",
                  mode === "login"
                    ? "bg-white text-indigo-600 shadow dark:bg-slate-900 dark:text-cyan-300"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
                )}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setError("");
                }}
                className={cls(
                  "flex-1 rounded-xl py-2.5 text-sm font-black transition",
                  mode === "register"
                    ? "bg-white text-indigo-600 shadow dark:bg-slate-900 dark:text-cyan-300"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
                )}
              >
                Create Account
              </button>
            </div>

            {error && (
              <div className="mb-5 flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300">
                <AlertCircle size={18} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {mode === "login" ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <h3 className="text-2xl font-black">Welcome back</h3>
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                    Sign in with your college email or roll number.
                  </p>
                </div>

                <label className="block text-sm font-black text-slate-600 dark:text-slate-300">
                  Email or Roll Number
                  <div className="relative mt-2">
                    <Mail
                      size={18}
                      className="absolute left-4 top-3.5 text-slate-400"
                    />
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="e.g. 717824I303 or 717824i303@akshaya.edu"
                      className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm font-semibold outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      required
                    />
                  </div>
                </label>

                <label className="block text-sm font-black text-slate-600 dark:text-slate-300">
                  Password
                  <div className="relative mt-2">
                    <Lock
                      size={18}
                      className="absolute left-4 top-3.5 text-slate-400"
                    />
                    <input
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-12 text-sm font-semibold outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-3 top-2.5 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                    >
                      {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </label>

                <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
                  <label className="flex cursor-pointer items-center gap-2 text-slate-600 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 rounded accent-indigo-600"
                    />
                    Keep me signed in
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      setForgotError("");
                      setForgotOpen(true);
                    }}
                    className="text-indigo-600 hover:underline dark:text-cyan-300"
                  >
                    Forgot password?
                  </button>
                </div>

                <Button
                  type="submit"
                  className="mt-2 w-full py-3.5 text-base"
                  icon={<ArrowRight size={18} />}
                >
                  Sign In to Campus360
                </Button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <h3 className="text-2xl font-black">Create Student Account</h3>
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                    Register to join departments, clubs, events, and placement drives.
                  </p>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400">
                    Full Name *
                    <div className="relative mt-1.5">
                      <User
                        size={16}
                        className="absolute left-3.5 top-3.5 text-slate-400"
                      />
                      <input
                        value={regForm.name}
                        onChange={(e) =>
                          setRegForm({ ...regForm, name: e.target.value })
                        }
                        placeholder="e.g. Priya Sharma"
                        className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm font-semibold text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        required
                      />
                    </div>
                  </label>

                  <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400">
                    Roll Number *
                    <input
                      value={regForm.roll}
                      onChange={(e) =>
                        setRegForm({ ...regForm, roll: e.target.value })
                      }
                      placeholder="e.g. 717824I310"
                      className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      required
                    />
                  </label>

                  <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400 md:col-span-2">
                    College Email *
                    <input
                      type="email"
                      value={regForm.email}
                      onChange={(e) =>
                        setRegForm({ ...regForm, email: e.target.value })
                      }
                      placeholder="e.g. priya@akshaya.edu"
                      className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      required
                    />
                  </label>

                  <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400">
                    Department
                    <select
                      value={regForm.department}
                      onChange={(e) =>
                        setRegForm({ ...regForm, department: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                      {departments
                        .filter((d) => d.category === "Academic")
                        .map((d) => (
                          <option key={d.id} value={d.title}>
                            {d.block} - {d.title}
                          </option>
                        ))}
                    </select>
                  </label>

                  <div className="grid grid-cols-2 gap-2">
                    <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400">
                      Year
                      <select
                        value={regForm.year}
                        onChange={(e) =>
                          setRegForm({ ...regForm, year: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white px-2.5 py-2.5 text-sm font-semibold text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      >
                        <option>First Year</option>
                        <option>Second Year</option>
                        <option>Third Year</option>
                        <option>Final Year</option>
                      </select>
                    </label>
                    <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400">
                      Section
                      <select
                        value={regForm.section}
                        onChange={(e) =>
                          setRegForm({ ...regForm, section: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white px-2.5 py-2.5 text-sm font-semibold text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      >
                        <option>A</option>
                        <option>B</option>
                        <option>C</option>
                      </select>
                    </label>
                  </div>

                  <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400">
                    Password *
                    <input
                      type="password"
                      value={regForm.password}
                      onChange={(e) =>
                        setRegForm({ ...regForm, password: e.target.value })
                      }
                      placeholder="Min 6 characters"
                      className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      required
                    />
                  </label>

                  <label className="text-xs font-black uppercase text-slate-500 dark:text-slate-400">
                    Confirm Password *
                    <input
                      type="password"
                      value={regForm.confirmPassword}
                      onChange={(e) =>
                        setRegForm({
                          ...regForm,
                          confirmPassword: e.target.value,
                        })
                      }
                      placeholder="Re-enter password"
                      className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      required
                    />
                  </label>
                </div>

                <Button
                  type="submit"
                  className="w-full py-3.5 text-base"
                  icon={<UserPlus size={18} />}
                >
                  Create Account & Enter Portal
                </Button>
              </form>
            )}
          </div>
        </motion.div>
      </div>

      <Modal
        open={forgotOpen}
        title="Reset Password"
        onClose={() => setForgotOpen(false)}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleForgotSubmit} className="space-y-4">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
            Verify your Roll Number and College Email to set a new password.
          </p>

          {forgotError && (
            <div className="rounded-xl bg-rose-50 p-3 text-sm font-bold text-rose-600 dark:bg-rose-950/60 dark:text-rose-300">
              {forgotError}
            </div>
          )}

          <label className="block text-sm font-black text-slate-600 dark:text-slate-300">
            Roll Number
            <input
              value={forgotForm.roll}
              onChange={(e) =>
                setForgotForm({ ...forgotForm, roll: e.target.value })
              }
              placeholder="e.g. 717824I303"
              className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              required
            />
          </label>

          <label className="block text-sm font-black text-slate-600 dark:text-slate-300">
            College Email
            <input
              type="email"
              value={forgotForm.email}
              onChange={(e) =>
                setForgotForm({ ...forgotForm, email: e.target.value })
              }
              placeholder="e.g. 717824i303@akshaya.edu"
              className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              required
            />
          </label>

          <label className="block text-sm font-black text-slate-600 dark:text-slate-300">
            New Password
            <input
              type="password"
              value={forgotForm.newPassword}
              onChange={(e) =>
                setForgotForm({ ...forgotForm, newPassword: e.target.value })
              }
              placeholder="Min 6 characters"
              className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              required
            />
          </label>

          <Button type="submit" className="w-full" icon={<KeyRound size={18} />}>
            Reset Password
          </Button>
        </form>
      </Modal>
    </div>
  );
}
