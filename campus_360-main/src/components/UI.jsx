import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";

export const cls = (...x) => x.filter(Boolean).join(" ");

export function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "U";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function Toast({ text }) {
  return (
    <AnimatePresence>
      {text && (
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -30, opacity: 0 }}
          className="fixed right-4 top-4 z-[90] flex max-w-sm items-center gap-3 rounded-2xl bg-slate-950 px-5 py-4 text-sm font-bold text-white shadow-2xl dark:bg-white dark:text-slate-950"
        >
          <CheckCircle2 className="shrink-0 text-emerald-400" size={22} />
          <span>{text}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Button({
  children,
  onClick,
  className = "",
  variant = "primary",
  icon,
  type = "button",
  disabled = false,
}) {
  const styles = {
    primary:
      "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-700 disabled:opacity-50",
    secondary:
      "border border-slate-200 bg-white/80 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:bg-slate-800",
    danger:
      "border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300 dark:hover:bg-rose-950",
    success:
      "bg-emerald-600 text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-700",
    ghost:
      "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cls(
        "ripple inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition active:scale-95 disabled:cursor-not-allowed",
        styles[variant],
        className
      )}
    >
      {icon}
      {children}
    </button>
  );
}

export function Card({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className={cls(
        "glass rounded-[20px] p-5 shadow-xl shadow-slate-200/60 dark:shadow-black/30",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function Modal({ open, title, children, onClose, maxWidth = "max-w-4xl" }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className={cls(
              "max-h-[88vh] w-full overflow-auto rounded-[28px] border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-white",
              maxWidth
            )}
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-extrabold">{title}</h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={22} />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Title({ title, subtitle, action }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-white">
          {title}
        </h2>
        <p className="mt-1 font-semibold text-slate-500 dark:text-slate-400">
          {subtitle}
        </p>
      </div>
      {action}
    </div>
  );
}

export function Info({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-100 p-3 dark:bg-slate-800">
      <p className="text-[11px] font-black uppercase text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="mt-1 font-black text-slate-900 dark:text-white">{value}</p>
    </div>
  );
}
