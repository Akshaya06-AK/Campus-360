import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  CalendarDays,
  CheckCheck,
  ChevronRight,
  Home,
  LogOut,
  Menu,
  MessageCircle,
  Moon,
  Search,
  Send,
  Settings,
  Smartphone,
  Sparkles,
  Sun,
  User,
  Users,
} from "lucide-react";
import { useCampus } from "../context/CampusContext";
import { announcements, events, placements, resources } from "../data/campusCatalog";
import { Button, Modal, cls, getInitials } from "./UI";

export const navItems = [
  ["Dashboard", Home, "dashboard"],
  ["CGPA Calculator", Calculator, "cgpa"],
  ["Departments", Building2, "departments"],
  ["Clubs", Users, "clubs"],
  ["Events", CalendarDays, "events"],
  ["Announcements", Bell, "announcements"],
  ["Resources", BookOpen, "resources"],
  ["Placements", Briefcase, "placements"],
  ["Profile", User, "profile"],
  ["Settings", Settings, "settings"],
];

export function Sidebar({ active, setActive, open, setOpen }) {
  const { currentUser, logout, canInstall, installApp } = useCampus();

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      <aside
        className={cls(
          "fixed left-0 top-0 z-40 flex h-screen w-72 flex-col border-r border-slate-200/70 bg-white/85 p-5 backdrop-blur-2xl transition-transform duration-300 dark:border-slate-800 dark:bg-slate-950/90",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="mb-6 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-2xl shadow-lg shadow-indigo-500/30">
            🎓
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 dark:text-white">
              Akshaya
            </h1>
            <p className="text-sm font-bold text-indigo-600 dark:text-cyan-300">
              Campus360
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto pr-1">
          {navItems.map(([label, Icon, key]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setActive(key);
                setOpen(false);
              }}
              className={cls(
                "flex w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-2.5 text-left text-sm font-bold transition-all",
                active === key
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                  : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              )}
            >
              <Icon size={19} />
              <span>{label}</span>
              {active === key && <ChevronRight className="ml-auto" size={17} />}
            </button>
          ))}
        </nav>

        <div className="mt-4 border-t border-slate-200/80 pt-4 dark:border-slate-800">
          <div className="mb-3 flex items-center gap-3 rounded-2xl bg-slate-100/90 p-3 dark:bg-slate-900">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-sm font-black text-white">
              {getInitials(currentUser?.name)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-black text-slate-900 dark:text-white">
                {currentUser?.name}
              </p>
              <p className="truncate text-xs font-bold text-slate-500 dark:text-slate-400">
                {currentUser?.roll} · {currentUser?.role}
              </p>
            </div>
          </div>

          {canInstall && (
            <button
              type="button"
              onClick={() => installApp()}
              className="mb-2 flex w-full cursor-pointer items-center gap-3 rounded-2xl bg-indigo-50 px-4 py-2.5 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-cyan-300 dark:hover:bg-indigo-950"
            >
              <Smartphone size={19} />
              Install App
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              logout();
            }}
            className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-bold text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export function Navbar({ setActive, setSideOpen }) {
  const {
    currentUser,
    clubs,
    departments,
    dark,
    setDark,
    notify,
    toggleReadAnnouncement,
    markAllAnnouncementsRead,
    replyToMessage,
    markMessageRead,
  } = useCampus();

  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [recent, setRecent] = useState([
    "D Block · Artificial Intelligence and Data Science",
    "CGPA Calculator",
    "AI Club",
    "Google Placement",
  ]);

  const [notifOpen, setNotifOpen] = useState(false);
  const [msgOpen, setMsgOpen] = useState(false);
  const [selectedThreadId, setSelectedThreadId] = useState(
    currentUser?.messages?.[0]?.id || null
  );
  const [replyText, setReplyText] = useState("");

  const searchCatalog = useMemo(() => {
    const items = [
      { label: "CGPA Calculator", category: "Tool", page: "cgpa" },
      { label: "Profile", category: "Account", page: "profile" },
      { label: "Settings", category: "Account", page: "settings" },
      ...departments.map((d) => ({
        label: `${d.block} · ${d.title}`,
        category: "Department",
        page: "departments",
      })),
      ...clubs.map((c) => ({
        label: `${c.icon} ${c.name}`,
        category: "Club",
        page: "clubs",
      })),
      ...events.map((e) => ({
        label: `${e.name} (${e.date})`,
        category: "Event",
        page: "events",
      })),
      ...placements.map((p) => ({
        label: `${p.company} Placement (${p.package})`,
        category: "Placement",
        page: "placements",
      })),
      ...resources.map((r) => ({
        label: `${r.name} (${r.type})`,
        category: "Resource",
        page: "resources",
      })),
      ...announcements.map((a) => ({
        label: `${a.title} · ${a.tag}`,
        category: "Announcement",
        page: "announcements",
      })),
    ];
    return items;
  }, [departments, clubs]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchCatalog
      .filter(
        (x) =>
          x.label.toLowerCase().includes(q) ||
          x.category.toLowerCase().includes(q)
      )
      .slice(0, 7);
  }, [query, searchCatalog]);

  function openSearchItem(entry) {
    const label = typeof entry === "string" ? entry : entry.label;
    setRecent((prev) => [label, ...prev.filter((r) => r !== label)].slice(0, 5));

    if (typeof entry !== "string") {
      setActive(entry.page);
    } else {
      const match = searchCatalog.find((x) => x.label === entry);
      if (match) setActive(match.page);
      else {
        const q = entry.toLowerCase();
        if (q.includes("cgpa")) setActive("cgpa");
        else if (q.includes("club")) setActive("clubs");
        else if (q.includes("block") || q.includes("department"))
          setActive("departments");
        else if (q.includes("placement") || q.includes("google"))
          setActive("placements");
        else setActive("dashboard");
      }
    }
    setQuery("");
    setSearchOpen(false);
    notify(`Opened ${label}`);
  }

  const readList = currentUser?.readAnnouncements || [];
  const unreadAnnouncements = announcements.filter(
    (a) => !readList.includes(a.title)
  );
  const messages = currentUser?.messages || [];
  const unreadMessages = messages.filter((m) => m.unread).length;
  const activeThread =
    messages.find((m) => m.id === selectedThreadId) || messages[0] || null;

  const showSearchBox =
    searchOpen && (query.trim() !== "" || recent.length > 0);

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/75 px-4 py-4 backdrop-blur-2xl dark:border-slate-800 dark:bg-slate-950/75 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-2xl p-3 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
            onClick={() => setSideOpen(true)}
          >
            <Menu className="dark:text-white" />
          </button>

          <div className="relative flex-1">
            <Search
              className="absolute left-4 top-3.5 text-slate-400"
              size={20}
            />

            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              onBlur={() => {
                setTimeout(() => setSearchOpen(false), 180);
              }}
              placeholder="Search departments, clubs, events, resources, placements..."
              className="w-full rounded-2xl border border-slate-200 bg-white/80 py-3 pl-12 pr-4 text-sm font-semibold text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:focus:ring-indigo-950"
            />

            {showSearchBox && (
              <div className="absolute left-0 right-0 top-14 z-40 rounded-[22px] border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
                <p className="mb-2 text-xs font-black uppercase tracking-wide text-slate-400">
                  {query ? "Matching Results" : "Recent Searches"}
                </p>

                <div className="space-y-1">
                  {query ? (
                    results.length ? (
                      results.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => openSearchItem(item)}
                          className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold text-slate-700 hover:bg-indigo-50 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          <span className="flex items-center gap-3">
                            <Search size={15} className="text-indigo-500" />
                            {item.label}
                          </span>
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-black text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                            {item.category}
                          </span>
                        </button>
                      ))
                    ) : (
                      <p className="px-3 py-2 text-sm font-semibold text-slate-400">
                        No matches for "{query}"
                      </p>
                    )
                  ) : (
                    recent.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => openSearchItem(item)}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold text-slate-700 hover:bg-indigo-50 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <Search size={15} />
                        {item}
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setNotifOpen(true)}
            className="relative cursor-pointer rounded-2xl bg-white p-3 text-slate-700 shadow-sm transition hover:bg-indigo-50 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
            title="Notifications"
          >
            <Bell size={20} />
            {unreadAnnouncements.length > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-rose-500 px-1 text-[11px] font-black text-white">
                {unreadAnnouncements.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMsgOpen(true)}
            className="relative cursor-pointer rounded-2xl bg-white p-3 text-slate-700 shadow-sm transition hover:bg-indigo-50 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
            title="Messages"
          >
            <MessageCircle size={20} />
            {unreadMessages > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-indigo-600 px-1 text-[11px] font-black text-white">
                {unreadMessages}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setDark(!dark);
              notify(!dark ? "Dark mode enabled" : "Light mode enabled");
            }}
            className="cursor-pointer rounded-2xl bg-slate-950 p-3 text-white shadow-lg dark:bg-amber-400 dark:text-slate-950"
            title="Toggle theme"
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button
            type="button"
            onClick={() => setActive("profile")}
            className="hidden cursor-pointer items-center gap-3 rounded-2xl bg-white px-3 py-2 shadow-sm transition hover:bg-indigo-50 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800 sm:flex"
          >
            <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 text-sm font-black text-white">
              {getInitials(currentUser?.name)}
            </div>
            <span className="text-sm font-black">{currentUser?.name}</span>
          </button>
        </div>
      </header>

      {/* Notifications Modal */}
      <Modal
        open={notifOpen}
        title={`Notifications (${unreadAnnouncements.length} Unread)`}
        onClose={() => setNotifOpen(false)}
        maxWidth="max-w-2xl"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
            Campus announcements & circulars synced with your account.
          </p>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              icon={<CheckCheck size={16} />}
              onClick={markAllAnnouncementsRead}
            >
              Mark all read
            </Button>
            <Button
              onClick={() => {
                setNotifOpen(false);
                setActive("announcements");
              }}
            >
              Open Announcements
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          {announcements.map((a) => {
            const isRead = readList.includes(a.title);
            return (
              <div
                key={a.title}
                className={cls(
                  "flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4",
                  isRead
                    ? "border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-800/40"
                    : "border-indigo-200 bg-indigo-50/70 dark:border-indigo-900 dark:bg-indigo-950/30"
                )}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-black text-indigo-700 dark:bg-indigo-950 dark:text-cyan-300">
                      {a.tag}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      {a.date}
                    </span>
                  </div>
                  <h4 className="mt-1.5 font-black">{a.title}</h4>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {a.message}
                  </p>
                </div>

                <Button
                  variant="secondary"
                  onClick={() => toggleReadAnnouncement(a.title)}
                >
                  {isRead ? "Read" : "Mark Read"}
                </Button>
              </div>
            );
          })}
        </div>
      </Modal>

      {/* Messages Inbox Modal */}
      <Modal
        open={msgOpen}
        title="Campus Messages"
        onClose={() => setMsgOpen(false)}
        maxWidth="max-w-3xl"
      >
        <div className="grid gap-4 md:grid-cols-12">
          <div className="space-y-2 md:col-span-5">
            {messages.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setSelectedThreadId(m.id);
                  markMessageRead(m.id);
                }}
                className={cls(
                  "w-full rounded-2xl border p-3 text-left transition",
                  activeThread?.id === m.id
                    ? "border-indigo-500 bg-indigo-50 dark:border-cyan-400 dark:bg-indigo-950/40"
                    : "border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-black">{m.sender}</p>
                  {m.unread && (
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-indigo-600" />
                  )}
                </div>
                <p className="mt-1 truncate text-xs font-bold text-indigo-600 dark:text-cyan-300">
                  {m.subject}
                </p>
                <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
                  {m.preview}
                </p>
              </button>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 p-4 dark:border-slate-800 md:col-span-7">
            {activeThread ? (
              <>
                <div>
                  <h4 className="text-lg font-black">{activeThread.subject}</h4>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    From: {activeThread.sender} · {activeThread.time}
                  </p>

                  <div className="mt-4 max-h-56 space-y-2.5 overflow-y-auto pr-1">
                    {activeThread.replies.map((r, idx) => (
                      <div
                        key={idx}
                        className={cls(
                          "rounded-2xl p-3 text-sm",
                          r.from === currentUser?.name
                            ? "ml-6 bg-indigo-600 text-white"
                            : "mr-6 bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200"
                        )}
                      >
                        <p className="text-[11px] font-black opacity-80">
                          {r.from} · {r.time}
                        </p>
                        <p className="mt-1 font-medium">{r.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!replyText.trim()) return;
                    replyToMessage(activeThread.id, replyText);
                    setReplyText("");
                  }}
                  className="mt-4 flex gap-2"
                >
                  <input
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Write a reply..."
                    className="flex-1 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                  <Button type="submit" icon={<Send size={16} />}>
                    Send
                  </Button>
                </form>
              </>
            ) : (
              <p className="text-sm font-semibold text-slate-500">
                Select a conversation to read.
              </p>
            )}
          </div>
        </div>
      </Modal>
    </>
  );
}

export function AssistantWidget({ setActive }) {
  const { currentUser, clubs, departments } = useCampus();
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([
    {
      role: "ai",
      text: `Hi ${currentUser?.name || "there"}! Ask me about your joined clubs, departments, campus block locations, CGPA, events, or placement eligibility.`,
    },
  ]);

  function buildReply(question) {
    const q = question.toLowerCase();

    if (q.includes("club")) {
      const joined = clubs.filter((c) =>
        currentUser?.joinedClubs.includes(c.id)
      );
      const joinedNames = joined.length
        ? joined.map((c) => `${c.icon} ${c.name}`).join(", ")
        : "none yet";
      return `You are currently a member of ${joined.length} club(s): ${joinedNames}. There are ${clubs.length} total clubs available in the Clubs tab—you can also add your own club anytime!`;
    }

    if (q.includes("department") || q.includes("block") || q.includes("lab")) {
      const joinedDepts = departments.filter((d) =>
        currentUser?.joinedDepartments.includes(d.id)
      );
      const matched = departments.find(
        (d) =>
          q.includes(d.block.toLowerCase()) ||
          q.includes(d.title.toLowerCase()) ||
          q.includes(d.badge.toLowerCase())
      );
      if (matched) {
        return `${matched.block} (${matched.title}) is located at ${matched.mapZone}. HOD/Incharge: ${matched.hod}. Labs: ${matched.labs.join(", ")}.`;
      }
      return `You have joined ${joinedDepts.length} department(s): ${
        joinedDepts.map((d) => `${d.block} (${d.title})`).join(", ") || "none yet"
      }. Visit the Departments tab to join, inspect timetables, or add a new department.`;
    }

    if (q.includes("cgpa") || q.includes("gpa")) {
      return `Your current profile CGPA is ${currentUser?.cgpa}. Open the CGPA Calculator tab to enter subject grades (O=10, A+=9, A=8...) and credits, and save your calculated GPA directly to your profile!`;
    }

    if (q.includes("placement") || q.includes("job") || q.includes("eligible") || q.includes("google")) {
      const cgpaNum = parseFloat(currentUser?.cgpa || "0");
      const eligible = placements.filter((p) => cgpaNum >= p.minCgpa);
      return `With your CGPA of ${currentUser?.cgpa}, you meet the CGPA cutoff for ${eligible.length} out of ${placements.length} companies (${eligible.map((p) => p.company).join(", ")}).`;
    }

    if (q.includes("event") || q.includes("hackathon")) {
      const next = events.slice(0, 3).map((e) => `${e.name} (${e.date} at ${e.venue})`).join("; ");
      return `Upcoming campus events: ${next}. Head to the Events tab to register!`;
    }

    return `I can help with Campus360! Try asking about "my joined clubs", "where is D Block", "my placement eligibility", "upcoming events", or "how to calculate CGPA".`;
  }

  function sendMessage(textToSend) {
    const clean = textToSend.trim();
    if (!clean) return;
    const reply = buildReply(clean);
    setChat((prev) => [
      ...prev,
      { role: "user", text: clean },
      { role: "ai", text: reply },
    ]);
    setMsg("");
  }

  const quickPrompts = [
    "Which clubs did I join?",
    "Where is D Block?",
    "Am I eligible for placements?",
    "Show upcoming events",
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-30 grid h-16 w-16 cursor-pointer place-items-center rounded-3xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-2xl shadow-indigo-500/40 transition hover:scale-105"
        title="Open AI Campus Assistant"
      >
        <Sparkles />
      </button>

      <Modal
        open={open}
        title="AI Campus Assistant"
        onClose={() => setOpen(false)}
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => sendMessage(p)}
                className="cursor-pointer rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-black text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-950 dark:text-cyan-300"
              >
                {p}
              </button>
            ))}
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
            {chat.map((entry, idx) => (
              <div
                key={idx}
                className={cls(
                  "rounded-2xl p-3 text-sm font-semibold",
                  entry.role === "user"
                    ? "ml-10 bg-indigo-600 text-white"
                    : "mr-10 bg-white text-slate-800 shadow-sm dark:bg-slate-900 dark:text-slate-100"
                )}
              >
                {entry.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(msg);
            }}
            className="flex gap-2"
          >
            <input
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Ask anything about Campus360..."
              className="flex-1 rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />

            <Button type="submit" icon={<Send size={18} />}>
              Send
            </Button>
          </form>

          <div className="flex flex-wrap gap-2 pt-1 text-xs">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setActive("departments");
              }}
              className="font-bold text-indigo-600 hover:underline dark:text-cyan-300"
            >
              Go to Departments →
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setActive("clubs");
              }}
              className="font-bold text-indigo-600 hover:underline dark:text-cyan-300"
            >
              Go to Clubs →
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
