import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Bookmark,
  Briefcase,
  Building2,
  Calculator,
  CalendarDays,
  CheckCircle2,
  Compass,
  Download,
  Eye,
  FileText,
  GraduationCap,
  MapPinned,
  Plus,
  Search,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { useCampus } from "../context/CampusContext";
import { events, resources } from "../data/campusCatalog";
import { Button, Card, Info, Modal, Title, cls } from "../components/UI";

const gradeMap = {
  O: 10,
  "A+": 9,
  A: 8,
  "B+": 7,
  B: 6,
  C: 5,
  U: 0,
};

const weeklyTimetable = {
  Mon: [
    "09:00 - Engineering Mathematics",
    "10:00 - AI Basics",
    "11:30 - Python Lab",
    "02:00 - Data Science",
  ],
  Tue: [
    "09:00 - Physics",
    "10:15 - Communication Skills",
    "11:30 - AI Lab",
    "02:00 - Central Library",
  ],
  Wed: [
    "09:00 - Data Structures",
    "11:00 - Statistics",
    "02:00 - Club Activity Hour",
    "04:00 - AI Club Meet",
  ],
  Thu: [
    "09:00 - Engineering Mathematics",
    "10:15 - Python Programming",
    "01:30 - Physics Lab",
    "03:30 - Mentor Session",
  ],
  Fri: [
    "09:00 - AI Basics",
    "11:00 - Problem Solving",
    "02:00 - Coding Practice",
    "04:00 - Seminar",
  ],
};

export function Dashboard({ setActive, notify }) {
  const { currentUser, clubs, departments } = useCampus();
  const [day, setDay] = useState("Mon");

  const joinedClubsList = clubs.filter((c) =>
    currentUser?.joinedClubs.includes(c.id)
  );
  const joinedDeptsList = departments.filter((d) =>
    currentUser?.joinedDepartments.includes(d.id)
  );

  const quick = [
    ["CGPA Calculator", Calculator, "Calculate Now", "from-indigo-600 to-cyan-500", "cgpa"],
    ["Departments", Building2, "Join & Explore", "from-emerald-500 to-teal-500", "departments"],
    ["Clubs", Users, "Join Clubs", "from-purple-600 to-fuchsia-500", "clubs"],
    ["Placements", Briefcase, "Explore Jobs", "from-amber-500 to-orange-500", "placements"],
  ];

  const totalMembers = departments.reduce((s, d) => s + (d.students || 0), 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {quick.map(([title, Icon, button, gradient, key]) => (
          <motion.div
            whileHover={{ scale: 1.03 }}
            key={title}
            className={`card-hover rounded-[24px] bg-gradient-to-br ${gradient} p-5 text-white shadow-xl`}
          >
            <Icon size={34} />
            <h3 className="mt-5 text-xl font-black">{title}</h3>
            <button
              type="button"
              onClick={() => {
                setActive(key);
                notify(`${title} opened`);
              }}
              className="mt-5 cursor-pointer rounded-2xl bg-white/20 px-4 py-2 text-sm font-black backdrop-blur transition hover:bg-white/30"
            >
              {button} →
            </button>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Campus Members", totalMembers.toLocaleString(), GraduationCap],
          ["Departments", `${departments.length} (${joinedDeptsList.length} joined)`, Building2],
          ["Clubs", `${clubs.length} (${joinedClubsList.length} joined)`, Users],
          ["Upcoming Events", String(events.length), CalendarDays],
        ].map(([title, value, Icon]) => (
          <Card key={title}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-black text-slate-500 dark:text-slate-400">
                  {title}
                </p>
                <h3 className="mt-2 text-2xl font-black text-slate-900 dark:text-white">
                  {value}
                </h3>
              </div>
              <div className="rounded-2xl bg-indigo-100 p-3 text-indigo-600 dark:bg-indigo-950 dark:text-cyan-300">
                <Icon />
              </div>
            </div>

            <div className="mt-5 flex h-12 items-end gap-1">
              {[30, 58, 42, 80, 54, 92, 70].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-t-lg bg-gradient-to-t from-indigo-500 to-cyan-400"
                />
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* My Joined Departments & Clubs */}
      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              My Joined Departments ({joinedDeptsList.length})
            </h3>
            <Button variant="ghost" onClick={() => setActive("departments")}>
              Manage →
            </Button>
          </div>
          {joinedDeptsList.length ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {joinedDeptsList.map((d) => (
                <span
                  key={d.id}
                  className="inline-flex items-center gap-2 rounded-2xl bg-indigo-50 px-3.5 py-2 text-sm font-bold text-indigo-700 dark:bg-indigo-950 dark:text-cyan-200"
                >
                  <Building2 size={15} />
                  {d.block} · {d.title}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm font-semibold text-slate-500 dark:text-slate-400">
              You haven&apos;t joined any department yet. Open Departments to join or add one!
            </p>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              My Joined Clubs ({joinedClubsList.length})
            </h3>
            <Button variant="ghost" onClick={() => setActive("clubs")}>
              Explore →
            </Button>
          </div>
          {joinedClubsList.length ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {joinedClubsList.map((c) => (
                <span
                  key={c.id}
                  className="inline-flex items-center gap-2 rounded-2xl bg-purple-50 px-3.5 py-2 text-sm font-bold text-purple-700 dark:bg-purple-950/60 dark:text-purple-200"
                >
                  <span>{c.icon}</span>
                  {c.name}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm font-semibold text-slate-500 dark:text-slate-400">
              You haven&apos;t joined any clubs yet. Visit Clubs to join or start a new club!
            </p>
          )}
        </Card>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Timetable
            </h3>
            <div className="flex gap-1">
              {Object.keys(weeklyTimetable).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDay(d)}
                  className={cls(
                    "cursor-pointer rounded-xl px-2.5 py-1 text-xs font-black transition",
                    day === d
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
          {weeklyTimetable[day].map((x) => (
            <p
              key={x}
              className="mt-3 rounded-xl bg-slate-100 p-3 text-sm font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {x}
            </p>
          ))}
        </Card>

        <Card>
          <h3 className="text-lg font-black text-slate-900 dark:text-white">
            Attendance
          </h3>
          <div className="mt-5 flex items-center gap-5">
            <div className="grid h-28 w-28 place-items-center rounded-full border-[10px] border-indigo-500 text-2xl font-black text-slate-900 dark:text-white">
              {currentUser?.attendance || "93%"}
            </div>
            <div className="space-y-2 text-sm font-bold text-slate-600 dark:text-slate-300">
              <p>Present: 140 hrs</p>
              <p>Absent: 10 hrs</p>
              <p className="text-emerald-600 dark:text-emerald-400">
                Status: Safe (75%+ Required)
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-black text-slate-900 dark:text-white">
            Weather & Quote
          </h3>
          <p className="mt-4 text-4xl font-black text-slate-900 dark:text-white">
            28°C
          </p>
          <p className="font-bold text-slate-500 dark:text-slate-400">
            Coimbatore · Sunny
          </p>
          <p className="mt-4 text-sm font-bold text-slate-600 dark:text-slate-300">
            “Success is built one lecture, one project, and one challenge at a time.”
          </p>
        </Card>
      </div>
    </div>
  );
}

export function CGPA() {
  const { currentUser, notify, saveCgpaSubjects, saveCgpaToProfile } =
    useCampus();

  const [count, setCount] = useState(
    currentUser?.cgpaSubjects?.length || 5
  );
  const [subjects, setSubjects] = useState(
    currentUser?.cgpaSubjects || [
      { name: "Subject 1", grade: "A+", credit: 3 },
    ]
  );
  const [result, setResult] = useState(null);

  function syncSubjects(next) {
    setSubjects(next);
    saveCgpaSubjects(next);
  }

  function generate() {
    const n = Math.max(1, Math.min(Number(count) || 1, 15));
    const next = Array.from({ length: n }, (_, i) => ({
      name: `Subject ${i + 1}`,
      grade: "A+",
      credit: 3,
    }));
    syncSubjects(next);
    setResult(null);
    notify(`Generated ${n} subjects`);
  }

  function addRow() {
    const next = [
      ...subjects,
      { name: `Subject ${subjects.length + 1}`, grade: "A+", credit: 3 },
    ];
    syncSubjects(next);
    setCount(next.length);
  }

  function removeRow(index) {
    if (subjects.length <= 1) return notify("Keep at least 1 subject");
    const next = subjects.filter((_, i) => i !== index);
    syncSubjects(next);
    setCount(next.length);
  }

  function calculate() {
    if (!subjects.length) return notify("Generate or add subjects first");

    const credits = subjects.reduce(
      (sum, s) => sum + Math.max(0, Number(s.credit || 0)),
      0
    );
    const weighted = subjects.reduce(
      (sum, s) =>
        sum + (gradeMap[s.grade] ?? 0) * Math.max(0, Number(s.credit || 0)),
      0
    );

    if (!credits) return notify("Enter valid credits greater than 0");

    const gpa = (weighted / credits).toFixed(2);
    setResult({ gpa, credits, weighted });
    notify(`CGPA calculated: ${gpa}`);
  }

  function reset() {
    const fresh = [
      { name: "Subject 1", grade: "A+", credit: 3 },
      { name: "Subject 2", grade: "A+", credit: 3 },
      { name: "Subject 3", grade: "A+", credit: 3 },
      { name: "Subject 4", grade: "A+", credit: 3 },
      { name: "Subject 5", grade: "A+", credit: 3 },
    ];
    syncSubjects(fresh);
    setResult(null);
    setCount(5);
    notify("CGPA calculator reset");
  }

  const numGpa = result ? Number(result.gpa) : 0;
  const badge =
    numGpa >= 9
      ? "Excellent"
      : numGpa >= 8
      ? "Very Good"
      : numGpa >= 7
      ? "Good"
      : numGpa >= 5
      ? "Average"
      : "Needs Improvement";

  return (
    <div className="space-y-6">
      <Title
        title="CGPA Calculator"
        subtitle="Edit or generate subjects, set grades and credits, then calculate and save to your profile."
      />

      <Card>
        <div className="flex flex-wrap items-end gap-3">
          <label className="min-w-52 flex-1 text-sm font-black text-slate-600 dark:text-slate-300">
            Number of Subjects
            <input
              type="number"
              min={1}
              max={15}
              value={count}
              onChange={(e) => setCount(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white p-3 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>

          <Button onClick={generate} variant="secondary">
            Generate Subjects
          </Button>
          <Button onClick={addRow} variant="secondary" icon={<Plus size={17} />}>
            Add Subject
          </Button>
          <Button onClick={calculate} icon={<Calculator size={18} />}>
            Calculate CGPA
          </Button>
          <Button onClick={reset} variant="ghost">
            Reset
          </Button>
        </div>

        <div className="mt-6 space-y-3">
          {subjects.map((s, i) => (
            <div
              key={i}
              className="grid items-center gap-3 rounded-2xl bg-slate-50 p-3 dark:bg-slate-800 md:grid-cols-12"
            >
              <input
                value={s.name}
                onChange={(e) =>
                  syncSubjects(
                    subjects.map((x, j) =>
                      j === i ? { ...x, name: e.target.value } : x
                    )
                  )
                }
                placeholder="Subject Name"
                className="rounded-xl border border-slate-200 bg-white p-3 text-sm font-bold outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white md:col-span-5"
              />

              <select
                value={s.grade}
                onChange={(e) =>
                  syncSubjects(
                    subjects.map((x, j) =>
                      j === i ? { ...x, grade: e.target.value } : x
                    )
                  )
                }
                className="rounded-xl border border-slate-200 bg-white p-3 text-sm font-bold outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white md:col-span-3"
              >
                {Object.entries(gradeMap).map(([g, pts]) => (
                  <option key={g} value={g}>
                    {g} ({pts} pts)
                  </option>
                ))}
              </select>

              <input
                type="number"
                min={1}
                max={10}
                value={s.credit}
                onChange={(e) =>
                  syncSubjects(
                    subjects.map((x, j) =>
                      j === i ? { ...x, credit: e.target.value } : x
                    )
                  )
                }
                placeholder="Credits"
                className="rounded-xl border border-slate-200 bg-white p-3 text-sm font-bold outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white md:col-span-3"
              />

              <button
                type="button"
                onClick={() => removeRow(i)}
                className="grid h-11 place-items-center rounded-xl text-rose-500 transition hover:bg-rose-50 dark:hover:bg-rose-950/50 md:col-span-1"
                title="Remove subject"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        {result && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-6 rounded-[24px] bg-gradient-to-br from-indigo-600 to-cyan-500 p-6 text-white">
            <div className="flex flex-wrap items-center gap-6">
              <div className="grid h-32 w-32 place-items-center rounded-full border-[10px] border-white/55 text-3xl font-black">
                {result.gpa}
              </div>
              <div>
                <p className="text-sm font-black uppercase tracking-wider text-cyan-100">
                  Performance Badge · {result.credits} Credits
                </p>
                <h3 className="text-4xl font-black">{badge}</h3>
                <p className="mt-1 text-sm font-bold text-white/85">
                  Weighted Points: {result.weighted} / {result.credits * 10}
                </p>
              </div>
            </div>

            <Button
              variant="secondary"
              className="border-none bg-white text-indigo-700 hover:bg-indigo-50"
              onClick={() => saveCgpaToProfile(result.gpa, subjects)}
              icon={<CheckCircle2 size={18} />}
            >
              Save CGPA to Profile
            </Button>
          </div>
        )}
      </Card>

      {currentUser?.cgpaHistory?.length > 0 && (
        <Card>
          <h3 className="text-lg font-black">Saved CGPA History</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {currentUser.cgpaHistory.map((h) => (
              <div
                key={h.id}
                className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-800"
              >
                <p className="text-2xl font-black text-indigo-600 dark:text-cyan-300">
                  {h.cgpa}
                </p>
                <p className="mt-1 text-xs font-bold text-slate-500 dark:text-slate-400">
                  {h.subjectCount} Subjects · Saved {h.date}
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

const colorChoices = [
  ["Indigo → Cyan", "from-indigo-500 to-cyan-500"],
  ["Emerald → Teal", "from-emerald-500 to-teal-500"],
  ["Violet → Indigo", "from-violet-500 to-indigo-500"],
  ["Amber → Orange", "from-amber-500 to-orange-500"],
  ["Rose → Amber", "from-rose-500 to-amber-500"],
];

export function Departments({ notify }) {
  const { currentUser, departments, toggleJoinDepartment, addDepartment } =
    useCampus();

  const [selected, setSelected] = useState(null);
  const [detailTab, setDetailTab] = useState("overview");
  const [mapBlock, setMapBlock] = useState(null);
  const [filter, setFilter] = useState("all"); // all | joined | Academic | Facility
  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [formError, setFormError] = useState("");
  const [newDept, setNewDept] = useState({
    block: "",
    title: "",
    category: "Academic",
    badge: "",
    hod: "",
    description: "",
    faculty: 15,
    totalClasses: 8,
    subjects: "Core Engineering, Applied Lab",
    labs: "Department Lab, Innovation Studio",
    color: "from-indigo-500 to-cyan-500",
    autoJoin: true,
  });

  const joinedIds = currentUser?.joinedDepartments || [];

  const filtered = useMemo(() => {
    return departments.filter((d) => {
      if (filter === "joined" && !joinedIds.includes(d.id)) return false;
      if (
        (filter === "Academic" || filter === "Facility") &&
        d.category !== filter
      ) {
        return false;
      }
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        d.block.toLowerCase().includes(q) ||
        d.title.toLowerCase().includes(q) ||
        d.badge.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
      );
    });
  }, [departments, filter, joinedIds, search]);

  function handleAddSubmit(e) {
    e.preventDefault();
    setFormError("");
    const res = addDepartment(newDept);
    if (!res.ok) {
      setFormError(res.error);
      return;
    }
    setAddOpen(false);
    setNewDept({
      block: "",
      title: "",
      category: "Academic",
      badge: "",
      hod: "",
      description: "",
      faculty: 15,
      totalClasses: 8,
      subjects: "Core Engineering, Applied Lab",
      labs: "Department Lab, Innovation Studio",
      color: "from-indigo-500 to-cyan-500",
      autoJoin: true,
    });
  }

  function downloadResourceText(item) {
    const body = [
      item.name,
      `Type: ${item.type} | Pages: ${item.pages}`,
      item.desc,
      "",
      ...(item.content || []),
    ].join("\n");
    const blob = new Blob([body], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${item.name.replaceAll(" ", "_")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    notify(`${item.name} downloaded`);
  }

  return (
    <div className="space-y-6">
      <Title
        title="Departments & Campus Blocks"
        subtitle="Join departments, add new departments, and explore timetables, faculty, labs & campus map."
        action={
          <Button
            onClick={() => {
              setFormError("");
              setAddOpen(true);
            }}
            icon={<Plus size={18} />}
          >
            Add Department
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            ["all", `All (${departments.length})`],
            ["joined", `Joined (${joinedIds.length})`],
            ["Academic", "Academic"],
            ["Facility", "Campus Facilities"],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={cls(
                "cursor-pointer rounded-2xl px-4 py-2 text-sm font-black transition",
                filter === key
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                  : "bg-white/80 text-slate-600 hover:bg-indigo-50 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-3 text-slate-400" size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter departments..."
            className="w-full rounded-2xl border border-slate-200 bg-white/85 py-2.5 pl-10 pr-4 text-sm font-semibold outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((block) => {
          const isJoined = joinedIds.includes(block.id);
          return (
            <Card key={block.id} className="card-hover flex flex-col justify-between">
              <div>
                <div
                  className={`mb-4 h-2 rounded-full bg-gradient-to-r ${block.color}`}
                />

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-black text-indigo-700 dark:bg-indigo-950 dark:text-cyan-300">
                        {block.badge}
                      </span>
                      {isJoined && (
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                          Joined
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-xl font-black text-slate-900 dark:text-white">
                      {block.block}
                    </h3>
                    <p className="mt-1 font-bold text-slate-600 dark:text-slate-300">
                      {block.title}
                    </p>
                  </div>
                  <Building2 className="shrink-0 text-indigo-600 dark:text-cyan-300" />
                </div>

                <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">
                  {block.description}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  <Info label="Classes" value={block.totalClasses} />
                  <Info label="Faculty" value={block.faculty} />
                  <Info label="Members" value={block.students} />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <Button
                  variant={isJoined ? "success" : "primary"}
                  onClick={() => toggleJoinDepartment(block.id)}
                  icon={
                    isJoined ? <UserCheck size={17} /> : <UserPlus size={17} />
                  }
                >
                  {isJoined ? "Joined" : "Join"}
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => {
                    setSelected(block);
                    setDetailTab("overview");
                  }}
                  className="flex-1"
                  icon={<Eye size={17} />}
                >
                  Details
                </Button>

                <Button
                  onClick={() => setMapBlock(block)}
                  variant="secondary"
                  icon={<MapPinned size={17} />}
                >
                  Map
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Department Details Modal */}
      <Modal
        open={!!selected}
        title={`${selected?.block} - ${selected?.title}`}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {[
                  ["overview", "Overview & Floors"],
                  ["timetable", "Timetable"],
                  ["faculty", "Faculty List"],
                  ["resources", "Resources"],
                ].map(([t, label]) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setDetailTab(t)}
                    className={cls(
                      "cursor-pointer rounded-2xl px-4 py-2 text-sm font-black transition",
                      detailTab === t
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <Button
                variant={
                  joinedIds.includes(selected.id) ? "danger" : "primary"
                }
                onClick={() => toggleJoinDepartment(selected.id)}
                icon={
                  joinedIds.includes(selected.id) ? (
                    <UserCheck size={17} />
                  ) : (
                    <UserPlus size={17} />
                  )
                }
              >
                {joinedIds.includes(selected.id)
                  ? "Leave Department"
                  : "Join Department"}
              </Button>
            </div>

            {detailTab === "overview" && (
              <div className="space-y-5">
                <p className="rounded-2xl bg-indigo-50 p-4 font-bold text-indigo-950 dark:bg-indigo-950 dark:text-cyan-100">
                  {selected.description}
                </p>

                <div className="grid gap-3 md:grid-cols-4">
                  <Info label="Total Classes" value={selected.totalClasses} />
                  <Info label="Faculty" value={selected.faculty} />
                  <Info
                    label="Members"
                    value={
                      departments.find((d) => d.id === selected.id)?.students ??
                      selected.students
                    }
                  />
                  <Info label="Incharge" value={selected.hod} />
                </div>

                <h3 className="text-xl font-black">Floor-wise Classes & Subjects</h3>

                {selected.floors.map((floor) => (
                  <div
                    key={floor.name}
                    className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700"
                  >
                    <h4 className="font-black text-slate-900 dark:text-white">
                      {floor.name}
                    </h4>
                    <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
                      <b>Classes:</b> {floor.classes.join(", ")}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
                      <b>Subjects:</b> {floor.subjects.join(", ")}
                    </p>
                  </div>
                ))}

                <h3 className="text-xl font-black">Labs / Facilities</h3>
                <div className="flex flex-wrap gap-2">
                  {selected.labs.map((lab) => (
                    <span
                      key={lab}
                      className="rounded-full bg-amber-100 px-3 py-1 text-sm font-black text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                    >
                      {lab}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {detailTab === "timetable" && (
              <div className="space-y-3">
                {(selected.timetable || []).map((row) => (
                  <div
                    key={row.day}
                    className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700"
                  >
                    <h4 className="font-black text-indigo-600 dark:text-cyan-300">
                      {row.day}
                    </h4>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {row.slots.map((slot) => (
                        <span
                          key={slot}
                          className="rounded-xl bg-slate-100 px-3 py-1.5 text-sm font-bold dark:bg-slate-800"
                        >
                          {slot}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {detailTab === "faculty" && (
              <div className="grid gap-3 md:grid-cols-2">
                {(selected.facultyList || []).map((f) => (
                  <div
                    key={f.name}
                    className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700"
                  >
                    <h4 className="font-black">{f.name}</h4>
                    <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                      {f.role}
                    </p>
                    <p className="mt-2 inline-block rounded-full bg-indigo-50 px-3 py-0.5 text-xs font-black text-indigo-700 dark:bg-indigo-950 dark:text-cyan-300">
                      Cabin: {f.cabin}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {detailTab === "resources" && (
              <div className="grid gap-3 md:grid-cols-2">
                {resources.map((r) => (
                  <div
                    key={r.name}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 p-4 dark:border-slate-700"
                  >
                    <div>
                      <h4 className="font-black">{r.name}</h4>
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        {r.type} · {r.pages} pages
                      </p>
                    </div>
                    <Button
                      variant="secondary"
                      icon={<Download size={16} />}
                      onClick={() => downloadResourceText(r)}
                    >
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Interactive Campus Map Modal */}
      <Modal
        open={!!mapBlock}
        title={`Campus Map · ${mapBlock?.block}`}
        onClose={() => setMapBlock(null)}
        maxWidth="max-w-3xl"
      >
        {mapBlock && (
          <div className="space-y-5">
            <div className="rounded-2xl bg-indigo-50 p-4 dark:bg-indigo-950/60">
              <div className="flex items-center gap-2 font-black text-indigo-700 dark:text-cyan-300">
                <Compass size={18} />
                <span>{mapBlock.mapZone || `${mapBlock.block} Campus Wing`}</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">
                {mapBlock.directions ||
                  `Follow the central campus signs to reach ${mapBlock.block}.`}
              </p>
            </div>

            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-wider text-slate-400">
                Interactive Campus Block Locator
              </p>
              <div className="grid grid-cols-2 gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50 sm:grid-cols-3">
                {departments.map((d) => {
                  const activeMap = d.id === mapBlock.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setMapBlock(d)}
                      className={cls(
                        "cursor-pointer rounded-2xl border p-3 text-left transition",
                        activeMap
                          ? "border-indigo-600 bg-indigo-600 text-white shadow-lg"
                          : "border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900"
                      )}
                    >
                      <p className="text-xs font-black uppercase opacity-80">
                        {d.badge}
                      </p>
                      <p className="mt-1 font-black">{d.block}</p>
                      <p className="truncate text-xs font-semibold opacity-85">
                        {d.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Department Modal */}
      <Modal
        open={addOpen}
        title="Add New Department / Block"
        onClose={() => setAddOpen(false)}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          {formError && (
            <div className="rounded-xl bg-rose-50 p-3 text-sm font-bold text-rose-600 dark:bg-rose-950/60 dark:text-rose-300">
              {formError}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-black text-slate-600 dark:text-slate-300">
              Block / Code *
              <input
                value={newDept.block}
                onChange={(e) =>
                  setNewDept({ ...newDept, block: e.target.value })
                }
                placeholder="e.g. E Block"
                className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                required
              />
            </label>

            <label className="text-sm font-black text-slate-600 dark:text-slate-300">
              Department Name *
              <input
                value={newDept.title}
                onChange={(e) =>
                  setNewDept({ ...newDept, title: e.target.value })
                }
                placeholder="e.g. Electronics & Communication"
                className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                required
              />
            </label>

            <label className="text-sm font-black text-slate-600 dark:text-slate-300">
              Category
              <select
                value={newDept.category}
                onChange={(e) =>
                  setNewDept({ ...newDept, category: e.target.value })
                }
                className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="Academic">Academic Department</option>
                <option value="Facility">Campus Facility</option>
              </select>
            </label>

            <label className="text-sm font-black text-slate-600 dark:text-slate-300">
              Short Badge
              <input
                value={newDept.badge}
                onChange={(e) =>
                  setNewDept({ ...newDept, badge: e.target.value })
                }
                placeholder="e.g. ECE"
                className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>

            <label className="text-sm font-black text-slate-600 dark:text-slate-300">
              HOD / Incharge
              <input
                value={newDept.hod}
                onChange={(e) => setNewDept({ ...newDept, hod: e.target.value })}
                placeholder="e.g. Dr. K. Sundar"
                className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>

            <label className="text-sm font-black text-slate-600 dark:text-slate-300">
              Color Theme
              <select
                value={newDept.color}
                onChange={(e) =>
                  setNewDept({ ...newDept, color: e.target.value })
                }
                className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {colorChoices.map(([name, val]) => (
                  <option key={val} value={val}>
                    {name}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-black text-slate-600 dark:text-slate-300">
              Subjects (comma-separated)
              <input
                value={newDept.subjects}
                onChange={(e) =>
                  setNewDept({ ...newDept, subjects: e.target.value })
                }
                className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>

            <label className="text-sm font-black text-slate-600 dark:text-slate-300">
              Labs / Facilities (comma-separated)
              <input
                value={newDept.labs}
                onChange={(e) =>
                  setNewDept({ ...newDept, labs: e.target.value })
                }
                className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
          </div>

          <label className="block text-sm font-black text-slate-600 dark:text-slate-300">
            Description
            <textarea
              rows={2}
              value={newDept.description}
              onChange={(e) =>
                setNewDept({ ...newDept, description: e.target.value })
              }
              placeholder="Overview of courses, labs, and department highlights..."
              className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>

          <label className="flex cursor-pointer items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={newDept.autoJoin}
              onChange={(e) =>
                setNewDept({ ...newDept, autoJoin: e.target.checked })
              }
              className="h-4 w-4 accent-indigo-600"
            />
            Join this department immediately after creating
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" icon={<Plus size={18} />}>
              Create Department
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function Resources({ notify }) {
  const { currentUser, toggleBookmarkResource } = useCampus();
  const [preview, setPreview] = useState(null);
  const [filter, setFilter] = useState("all");

  const bookmarked = currentUser?.bookmarkedResources || [];

  const filtered = resources.filter((r) => {
    if (filter === "saved") return bookmarked.includes(r.name);
    if (filter !== "all") return r.type === filter;
    return true;
  });

  function downloadResource(item) {
    const text = [
      `=== ${item.name} ===`,
      `Type: ${item.type} · Pages: ${item.pages}`,
      item.desc,
      "",
      ...(item.content || []),
    ].join("\n");

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${item.name.replaceAll(" ", "_")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    notify(`${item.name} downloaded`);
  }

  return (
    <div className="space-y-6">
      <Title
        title="Resource Center"
        subtitle="Preview study outlines, download notes, and bookmark important materials."
      />

      <div className="flex flex-wrap gap-2">
        {["all", "saved", "Notes", "PYQ", "PDF", "Schedule", "QB", "Library"].map(
          (f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cls(
                "cursor-pointer rounded-2xl px-4 py-2 text-sm font-black capitalize transition",
                filter === f
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                  : "bg-white/80 text-slate-600 hover:bg-indigo-50 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              )}
            >
              {f === "saved" ? `Bookmarked (${bookmarked.length})` : f}
            </button>
          )
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => {
          const isSaved = bookmarked.includes(item.name);
          return (
            <Card key={item.name} className="card-hover flex flex-col justify-between">
              <div>
                <FileText
                  className="text-indigo-600 dark:text-cyan-300"
                  size={38}
                />

                <h3 className="mt-4 text-xl font-black text-slate-900 dark:text-white">
                  {item.name}
                </h3>

                <p className="mt-2 font-bold text-slate-500 dark:text-slate-400">
                  {item.type} · {item.pages} pages
                </p>

                <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <Button onClick={() => setPreview(item)} icon={<Eye size={17} />}>
                  Preview
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => downloadResource(item)}
                  icon={<Download size={17} />}
                >
                  Download
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => toggleBookmarkResource(item.name)}
                  icon={
                    <Bookmark
                      size={17}
                      className={isSaved ? "fill-indigo-500 text-indigo-500" : ""}
                    />
                  }
                >
                  {isSaved ? "Saved" : "Save"}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal
        open={!!preview}
        title={`${preview?.name} Preview`}
        onClose={() => setPreview(null)}
        maxWidth="max-w-2xl"
      >
        {preview && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 rounded-2xl bg-indigo-50 p-4 dark:bg-indigo-950/60">
              <FileText
                size={40}
                className="shrink-0 text-indigo-600 dark:text-cyan-300"
              />
              <div>
                <h3 className="text-xl font-black">{preview.name}</h3>
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {preview.desc} ({preview.type} · {preview.pages} pages)
                </p>
              </div>
            </div>

            <div className="space-y-2 rounded-2xl border border-slate-200 p-4 dark:border-slate-700">
              <p className="text-xs font-black uppercase tracking-wider text-slate-400">
                Contents & Study Outline
              </p>
              {(preview.content || []).map((line) => (
                <div
                  key={line}
                  className="rounded-xl bg-slate-50 p-3 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {line}
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setPreview(null)}>
                Close
              </Button>
              <Button
                icon={<Download size={17} />}
                onClick={() => downloadResource(preview)}
              >
                Download Full Notes
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
