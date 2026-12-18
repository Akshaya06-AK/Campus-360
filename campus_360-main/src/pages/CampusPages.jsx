import React, { useMemo, useState } from "react";
import {
  Bell,
  Building2,
  CalendarDays,
  CheckCheck,
  CheckCircle2,
  Download,
  Edit3,
  Eye,
  Heart,
  KeyRound,
  Lock,
  LogOut,
  MessageCircle,
  Moon,
  Plus,
  RotateCcw,
  Search,
  Shield,
  UserCheck,
  UserPlus,
  X,
  Zap,
} from "lucide-react";
import { useCampus } from "../context/CampusContext";
import { announcements, events, placements } from "../data/campusCatalog";
import { Button, Card, Info, Modal, Title, cls, getInitials } from "../components/UI";

const clubEmojis = ["🚀", "🎨", "🎵", "📚", "⚡", "🏆", "🌱", "🎭", "💻", "🤖", "🧠", "📸"];

export function Clubs() {
  const { currentUser, clubs, toggleJoinClub, toggleFavClub, addClub } =
    useCampus();

  const [filter, setFilter] = useState("all"); // all | joined | fav
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const [formError, setFormError] = useState("");
  const [newClub, setNewClub] = useState({
    name: "",
    icon: "🚀",
    category: "Technology",
    schedule: "Every Friday · 04:00 PM",
    venue: "Innovation Hub",
    coordinator: currentUser?.name || "",
    description: "",
    autoJoin: true,
  });

  const joined = currentUser?.joinedClubs || [];
  const fav = currentUser?.favoriteClubs || [];

  const filtered = useMemo(() => {
    return clubs.filter((club) => {
      if (filter === "joined" && !joined.includes(club.id)) return false;
      if (filter === "fav" && !fav.includes(club.id)) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        club.name.toLowerCase().includes(q) ||
        (club.category || "").toLowerCase().includes(q) ||
        club.description.toLowerCase().includes(q)
      );
    });
  }, [clubs, fav, filter, joined, search]);

  function handleAddClub(e) {
    e.preventDefault();
    setFormError("");
    const res = addClub(newClub);
    if (!res.ok) {
      setFormError(res.error);
      return;
    }
    setAddOpen(false);
    setNewClub({
      name: "",
      icon: "🚀",
      category: "Technology",
      schedule: "Every Friday · 04:00 PM",
      venue: "Innovation Hub",
      coordinator: currentUser?.name || "",
      description: "",
      autoJoin: true,
    });
  }

  return (
    <div className="space-y-6">
      <Title
        title="Clubs & Communities"
        subtitle="Join student clubs, mark favorites, view schedules, or create a new club."
        action={
          <Button
            onClick={() => {
              setFormError("");
              setAddOpen(true);
            }}
            icon={<Plus size={18} />}
          >
            Add Club
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            ["all", `All Clubs (${clubs.length})`],
            ["joined", `Joined (${joined.length})`],
            ["fav", `Favorites (${fav.length})`],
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
            placeholder="Search clubs..."
            className="w-full rounded-2xl border border-slate-200 bg-white/85 py-2.5 pl-10 pr-4 text-sm font-semibold outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {filtered.map((club) => {
          const isJoined = joined.includes(club.id);
          const isFav = fav.includes(club.id);
          return (
            <Card key={club.id} className="card-hover flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between">
                  <div className="text-5xl">{club.icon}</div>
                  {isJoined && (
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      Joined
                    </span>
                  )}
                </div>

                {club.category && (
                  <span className="mt-3 inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-black text-indigo-700 dark:bg-indigo-950 dark:text-cyan-300">
                    {club.category}
                  </span>
                )}

                <h3 className="mt-2 text-lg font-black text-slate-900 dark:text-white">
                  {club.name}
                </h3>

                <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                  {club.description}
                </p>

                <p className="mt-4 font-black text-indigo-600 dark:text-cyan-300">
                  {club.members} Members
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Button
                  variant={isJoined ? "success" : "primary"}
                  onClick={() => toggleJoinClub(club.id)}
                  icon={isJoined ? <UserCheck size={16} /> : <UserPlus size={16} />}
                >
                  {isJoined ? "Joined" : "Join"}
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => setSelected(club)}
                  icon={<Eye size={16} />}
                >
                  Info
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => toggleFavClub(club.id)}
                  icon={
                    <Heart
                      size={16}
                      className={isFav ? "fill-rose-500 text-rose-500" : ""}
                    />
                  }
                >
                  Fav
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Club Details Modal */}
      <Modal
        open={!!selected}
        title={selected ? `${selected.icon} ${selected.name}` : ""}
        onClose={() => setSelected(null)}
        maxWidth="max-w-xl"
      >
        {selected && (
          <div className="space-y-4">
            <p className="rounded-2xl bg-indigo-50 p-4 font-semibold text-indigo-950 dark:bg-indigo-950/60 dark:text-cyan-100">
              {selected.description}
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <Info label="Category" value={selected.category || "Campus Club"} />
              <Info
                label="Members"
                value={
                  clubs.find((c) => c.id === selected.id)?.members ??
                  selected.members
                }
              />
              <Info
                label="Meeting Schedule"
                value={selected.schedule || "Weekly"}
              />
              <Info label="Venue" value={selected.venue || "Campus Hall"} />
            </div>

            <Info
              label="Faculty / Student Coordinator"
              value={selected.coordinator || "Student Council"}
            />

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" onClick={() => setSelected(null)}>
                Close
              </Button>
              <Button
                variant={joined.includes(selected.id) ? "danger" : "primary"}
                onClick={() => toggleJoinClub(selected.id)}
              >
                {joined.includes(selected.id) ? "Leave Club" : "Join Club"}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Club Modal */}
      <Modal
        open={addOpen}
        title="Add New Student Club"
        onClose={() => setAddOpen(false)}
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleAddClub} className="space-y-4">
          {formError && (
            <div className="rounded-xl bg-rose-50 p-3 text-sm font-bold text-rose-600 dark:bg-rose-950/60 dark:text-rose-300">
              {formError}
            </div>
          )}

          <div>
            <p className="text-sm font-black text-slate-600 dark:text-slate-300">
              Choose Club Icon
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {clubEmojis.map((em) => (
                <button
                  key={em}
                  type="button"
                  onClick={() => setNewClub({ ...newClub, icon: em })}
                  className={cls(
                    "grid h-11 w-11 cursor-pointer place-items-center rounded-2xl border text-2xl transition",
                    newClub.icon === em
                      ? "border-indigo-600 bg-indigo-50 dark:border-cyan-400 dark:bg-indigo-950"
                      : "border-slate-200 dark:border-slate-700"
                  )}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-black text-slate-600 dark:text-slate-300">
              Club Name *
              <input
                value={newClub.name}
                onChange={(e) =>
                  setNewClub({ ...newClub, name: e.target.value })
                }
                placeholder="e.g. Cloud & DevOps Club"
                className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                required
              />
            </label>

            <label className="text-sm font-black text-slate-600 dark:text-slate-300">
              Category
              <input
                value={newClub.category}
                onChange={(e) =>
                  setNewClub({ ...newClub, category: e.target.value })
                }
                placeholder="e.g. Technology"
                className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>

            <label className="text-sm font-black text-slate-600 dark:text-slate-300">
              Meeting Schedule
              <input
                value={newClub.schedule}
                onChange={(e) =>
                  setNewClub({ ...newClub, schedule: e.target.value })
                }
                className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>

            <label className="text-sm font-black text-slate-600 dark:text-slate-300">
              Venue
              <input
                value={newClub.venue}
                onChange={(e) =>
                  setNewClub({ ...newClub, venue: e.target.value })
                }
                className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
          </div>

          <label className="block text-sm font-black text-slate-600 dark:text-slate-300">
            Coordinator Name
            <input
              value={newClub.coordinator}
              onChange={(e) =>
                setNewClub({ ...newClub, coordinator: e.target.value })
              }
              className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>

          <label className="block text-sm font-black text-slate-600 dark:text-slate-300">
            Description
            <textarea
              rows={2}
              value={newClub.description}
              onChange={(e) =>
                setNewClub({ ...newClub, description: e.target.value })
              }
              placeholder="What activities, workshops, or projects does this club host?"
              className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>

          <label className="flex cursor-pointer items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={newClub.autoJoin}
              onChange={(e) =>
                setNewClub({ ...newClub, autoJoin: e.target.checked })
              }
              className="h-4 w-4 accent-indigo-600"
            />
            Join this club immediately after creating
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" icon={<Plus size={18} />}>
              Create Club
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function Events() {
  const { currentUser, toggleRegisterEvent } = useCampus();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const registered = currentUser?.registeredEvents || [];

  const filtered = events.filter((e) =>
    filter === "registered" ? registered.includes(e.name) : true
  );

  return (
    <div className="space-y-6">
      <Title
        title="Events Timeline"
        subtitle="Register for upcoming campus events and manage your registrations."
      />

      <div className="flex gap-2">
        {[
          ["all", `All Events (${events.length})`],
          ["registered", `Registered (${registered.length})`],
        ].map(([k, l]) => (
          <button
            key={k}
            type="button"
            onClick={() => setFilter(k)}
            className={cls(
              "cursor-pointer rounded-2xl px-4 py-2 text-sm font-black transition",
              filter === k
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                : "bg-white/80 text-slate-600 hover:bg-indigo-50 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            )}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((event, index) => {
          const isReg = registered.includes(event.name);
          return (
            <Card key={event.name}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-indigo-100 font-black text-indigo-700 dark:bg-indigo-950 dark:text-cyan-300">
                    {index + 1}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-black text-slate-900 dark:text-white">
                        {event.name}
                      </h3>
                      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-black text-indigo-700 dark:bg-indigo-950 dark:text-cyan-300">
                        {event.category}
                      </span>
                    </div>
                    <p className="font-bold text-slate-500 dark:text-slate-400">
                      {event.date} · {event.time} · {event.venue}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-black text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                    {event.countdown}
                  </span>

                  <Button
                    variant="secondary"
                    onClick={() => setSelected(event)}
                    icon={<Eye size={16} />}
                  >
                    Details
                  </Button>

                  <Button
                    variant={isReg ? "success" : "primary"}
                    onClick={() => toggleRegisterEvent(event.name)}
                    icon={isReg ? <CheckCircle2 size={16} /> : <CalendarDays size={16} />}
                  >
                    {isReg ? "Registered" : "Register"}
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal
        open={!!selected}
        title={selected?.name || ""}
        onClose={() => setSelected(null)}
        maxWidth="max-w-lg"
      >
        {selected && (
          <div className="space-y-4">
            <p className="rounded-2xl bg-slate-100 p-4 font-semibold dark:bg-slate-800">
              {selected.description}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Info label="Date & Time" value={`${selected.date} · ${selected.time}`} />
              <Info label="Venue" value={selected.venue} />
            </div>
            <Button
              className="w-full"
              variant={registered.includes(selected.name) ? "danger" : "primary"}
              onClick={() => toggleRegisterEvent(selected.name)}
            >
              {registered.includes(selected.name)
                ? "Cancel Registration"
                : "Register Now"}
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}

export function Announcements() {
  const { currentUser, toggleReadAnnouncement, markAllAnnouncementsRead } =
    useCampus();
  const [filter, setFilter] = useState("all");

  const read = currentUser?.readAnnouncements || [];

  const filtered = announcements.filter((a) => {
    if (filter === "unread") return !read.includes(a.title);
    if (filter !== "all") return a.tag === filter;
    return true;
  });

  return (
    <div className="space-y-6">
      <Title
        title="Announcements"
        subtitle="Pinned announcements, circulars, exam schedules and scholarship notices."
        action={
          <Button
            variant="secondary"
            onClick={markAllAnnouncementsRead}
            icon={<CheckCheck size={17} />}
          >
            Mark All Read
          </Button>
        }
      />

      <div className="flex flex-wrap gap-2">
        {["all", "unread", "Pinned", "Circular", "Exam", "Holiday", "Scholarship"].map(
          (t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={cls(
                "cursor-pointer rounded-2xl px-4 py-2 text-sm font-black capitalize transition",
                filter === t
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                  : "bg-white/80 text-slate-600 hover:bg-indigo-50 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              )}
            >
              {t === "unread"
                ? `Unread (${announcements.length - read.length})`
                : t}
            </button>
          )
        )}
      </div>

      {filtered.map((item) => {
        const isRead = read.includes(item.title);
        return (
          <Card key={item.title}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-black text-indigo-700 dark:bg-indigo-950 dark:text-cyan-300">
                    {item.tag}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    {item.date}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-black text-slate-900 dark:text-white">
                  {item.title}
                </h3>

                <p className="font-semibold text-slate-500 dark:text-slate-400">
                  {item.message}
                </p>
              </div>

              <Button
                variant={isRead ? "secondary" : "primary"}
                onClick={() => toggleReadAnnouncement(item.title)}
              >
                {isRead ? "Read" : "Mark Read"}
              </Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

export function Placements() {
  const { currentUser, toggleApplyPlacement } = useCampus();
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");

  const applied = currentUser?.appliedPlacements || [];
  const userCgpa = parseFloat(currentUser?.cgpa || "0");

  const filtered = placements.filter((p) => {
    if (filter === "eligible") return userCgpa >= p.minCgpa;
    if (filter === "applied") return applied.includes(p.company);
    return true;
  });

  return (
    <div className="space-y-6">
      <Title
        title="Placement Dashboard"
        subtitle={`Checking eligibility against your current CGPA (${currentUser?.cgpa}).`}
      />

      <div className="flex flex-wrap gap-2">
        {[
          ["all", `All Drives (${placements.length})`],
          [
            "eligible",
            `Eligible (${placements.filter((p) => userCgpa >= p.minCgpa).length})`,
          ],
          ["applied", `Applied (${applied.length})`],
        ].map(([k, l]) => (
          <button
            key={k}
            type="button"
            onClick={() => setFilter(k)}
            className={cls(
              "cursor-pointer rounded-2xl px-4 py-2 text-sm font-black transition",
              filter === k
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                : "bg-white/80 text-slate-600 hover:bg-indigo-50 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            )}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((company) => {
          const isApplied = applied.includes(company.company);
          const isEligible = userCgpa >= company.minCgpa;
          return (
            <Card key={company.company} className="card-hover flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                      {company.company}
                    </h3>
                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {company.role}
                    </p>
                  </div>
                  <span
                    className={cls(
                      "rounded-full px-3 py-1 text-xs font-black",
                      isEligible
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                        : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                    )}
                  >
                    {isEligible ? "Eligible" : `Min ${company.minCgpa} CGPA`}
                  </span>
                </div>

                <p className="mt-3 text-3xl font-black text-indigo-600 dark:text-cyan-300">
                  {company.package}
                </p>

                <p className="mt-2 font-bold text-slate-500 dark:text-slate-400">
                  {company.eligibility}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <Button
                  variant={isApplied ? "success" : "primary"}
                  disabled={!isEligible && !isApplied}
                  onClick={() => toggleApplyPlacement(company.company)}
                >
                  {isApplied ? "Applied" : isEligible ? "Apply" : "Not Eligible"}
                </Button>

                <Button variant="secondary" onClick={() => setSelected(company)}>
                  Eligibility
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal
        open={!!selected}
        title={`${selected?.company} Eligibility & Rounds`}
        onClose={() => setSelected(null)}
        maxWidth="max-w-xl"
      >
        {selected && (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <Info label="Package" value={selected.package} />
              <Info label="Role" value={selected.role} />
            </div>
            <Info label="Eligibility" value={selected.eligibility} />

            <div className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-800">
              <p className="text-xs font-black uppercase text-slate-500 dark:text-slate-400">
                Selection Rounds
              </p>
              <ol className="mt-2 list-inside list-decimal space-y-1 text-sm font-bold">
                {(selected.rounds || []).map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ol>
            </div>

            <Button
              className="w-full"
              variant={applied.includes(selected.company) ? "danger" : "primary"}
              disabled={
                userCgpa < selected.minCgpa &&
                !applied.includes(selected.company)
              }
              onClick={() => toggleApplyPlacement(selected.company)}
            >
              {applied.includes(selected.company)
                ? "Withdraw Application"
                : userCgpa >= selected.minCgpa
                ? "Apply Now"
                : `Requires ${selected.minCgpa}+ CGPA (Yours: ${currentUser?.cgpa})`}
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}

export function Profile({ setActive }) {
  const { currentUser, clubs, departments, updateCurrentUser, notify } =
    useCampus();
  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState(currentUser);

  const [newTags, setNewTags] = useState({
    skills: "",
    achievements: "",
    certificates: "",
  });

  function openEdit() {
    setDraft(currentUser);
    setEdit(true);
  }

  function saveEdit(e) {
    e.preventDefault();
    updateCurrentUser({
      name: draft.name,
      roll: draft.roll,
      role: draft.role,
      year: draft.year,
      section: draft.section,
      department: draft.department,
      batch: draft.batch,
      cgpa: draft.cgpa,
      attendance: draft.attendance,
      email: draft.email,
    });
    setEdit(false);
    notify("Profile updated successfully");
  }

  function addTag(field) {
    const val = newTags[field].trim();
    if (!val) return;
    const currentList = currentUser[field] || [];
    if (currentList.includes(val)) return notify("Already added");
    updateCurrentUser({ [field]: [...currentList, val] });
    setNewTags({ ...newTags, [field]: "" });
    notify(`Added to ${field}`);
  }

  function removeTag(field, value) {
    updateCurrentUser({
      [field]: (currentUser[field] || []).filter((x) => x !== value),
    });
  }

  const joinedDepts = departments.filter((d) =>
    currentUser?.joinedDepartments.includes(d.id)
  );
  const joinedClubs = clubs.filter((c) =>
    currentUser?.joinedClubs.includes(c.id)
  );

  return (
    <div className="space-y-6">
      <Title
        title="Profile"
        subtitle="Student profile, academic records, skills, and joined departments & clubs."
      />

      <Card>
        <div className="flex flex-wrap items-center gap-6">
          <div className="grid h-28 w-28 place-items-center rounded-[32px] bg-gradient-to-br from-indigo-600 to-cyan-500 text-4xl font-black text-white">
            {getInitials(currentUser?.name)}
          </div>

          <div className="flex-1">
            <h3 className="text-3xl font-black text-slate-900 dark:text-white">
              {currentUser?.name}
            </h3>

            <p className="mt-2 font-black text-indigo-600 dark:text-cyan-300">
              {currentUser?.roll} · {currentUser?.department}
            </p>

            <p className="mt-1 font-bold text-slate-500 dark:text-slate-400">
              {currentUser?.role} · {currentUser?.year} · Section{" "}
              {currentUser?.section} · Batch {currentUser?.batch}
            </p>
          </div>

          <Button onClick={openEdit} icon={<Edit3 size={18} />}>
            Edit Profile
          </Button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <Info label="Roll Number" value={currentUser?.roll} />
          <Info label="Role" value={currentUser?.role} />
          <Info label="Year" value={currentUser?.year} />
          <Info label="Department" value={currentUser?.department} />
          <Info label="CGPA" value={currentUser?.cgpa} />
          <Info label="Attendance" value={currentUser?.attendance} />
          <Info label="Section" value={currentUser?.section} />
          <Info label="Email" value={currentUser?.email} />
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <TagBox
            title="Skills"
            data={currentUser?.skills || []}
            inputVal={newTags.skills}
            onInputChange={(v) => setNewTags({ ...newTags, skills: v })}
            onAdd={() => addTag("skills")}
            onRemove={(v) => removeTag("skills", v)}
          />
          <TagBox
            title="Achievements"
            data={currentUser?.achievements || []}
            inputVal={newTags.achievements}
            onInputChange={(v) => setNewTags({ ...newTags, achievements: v })}
            onAdd={() => addTag("achievements")}
            onRemove={(v) => removeTag("achievements", v)}
          />
          <TagBox
            title="Certificates"
            data={currentUser?.certificates || []}
            inputVal={newTags.certificates}
            onInputChange={(v) => setNewTags({ ...newTags, certificates: v })}
            onAdd={() => addTag("certificates")}
            onRemove={(v) => removeTag("certificates", v)}
          />
        </div>
      </Card>

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-black">Joined Departments</h4>
            <Button variant="ghost" onClick={() => setActive("departments")}>
              Manage →
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {joinedDepts.length ? (
              joinedDepts.map((d) => (
                <span
                  key={d.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 text-sm font-bold text-indigo-700 dark:bg-indigo-950 dark:text-cyan-300"
                >
                  <Building2 size={14} /> {d.block} · {d.title}
                </span>
              ))
            ) : (
              <p className="text-sm font-semibold text-slate-400">
                No departments joined yet.
              </p>
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-black">Joined Clubs</h4>
            <Button variant="ghost" onClick={() => setActive("clubs")}>
              Explore →
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {joinedClubs.length ? (
              joinedClubs.map((c) => (
                <span
                  key={c.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1.5 text-sm font-bold text-purple-700 dark:bg-purple-950/60 dark:text-purple-200"
                >
                  {c.icon} {c.name}
                </span>
              ))
            ) : (
              <p className="text-sm font-semibold text-slate-400">
                No clubs joined yet.
              </p>
            )}
          </div>
        </Card>
      </div>

      <Modal open={edit} title="Edit Profile" onClose={() => setEdit(false)}>
        {draft && (
          <form onSubmit={saveEdit}>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                "name",
                "roll",
                "role",
                "year",
                "section",
                "department",
                "batch",
                "cgpa",
                "attendance",
                "email",
              ].map((key) => (
                <label
                  key={key}
                  className="text-sm font-black capitalize text-slate-600 dark:text-slate-300"
                >
                  {key}
                  <input
                    value={draft[key] || ""}
                    onChange={(e) =>
                      setDraft({ ...draft, [key]: e.target.value })
                    }
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white p-3 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </label>
              ))}
            </div>

            <Button type="submit" className="mt-5">
              Save Profile
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
}

function TagBox({ title, data, inputVal, onInputChange, onAdd, onRemove }) {
  return (
    <div>
      <h4 className="font-black text-slate-900 dark:text-white">{title}</h4>

      <div className="mt-3 flex flex-wrap gap-2">
        {data.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {item}
            <button
              type="button"
              onClick={() => onRemove(item)}
              className="cursor-pointer rounded-full p-0.5 text-slate-400 hover:text-rose-500"
              title="Remove"
            >
              <X size={13} />
            </button>
          </span>
        ))}
      </div>

      <div className="mt-3 flex gap-2">
        <input
          value={inputVal}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              onAdd();
            }
          }}
          placeholder={`Add ${title.slice(0, -1).toLowerCase()}...`}
          className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        />
        <button
          type="button"
          onClick={onAdd}
          className="cursor-pointer rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-black text-white hover:bg-indigo-700"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export function SettingsPage() {
  const {
    currentUser,
    dark,
    setDark,
    notify,
    toggleSetting,
    changePassword,
    resetDemoData,
    logout,
  } = useCampus();

  const [pwForm, setPwForm] = useState({
    currentPassword: "",
    newPassword: "",
  });
  const [pwError, setPwError] = useState("");
  const [pwModal, setPwModal] = useState(false);

  const settings = currentUser?.settings || {};

  const rows = [
    [
      "Dark Mode",
      dark,
      () => {
        setDark(!dark);
        notify(!dark ? "Dark mode enabled" : "Light mode enabled");
      },
      Moon,
    ],
    ["Notifications", settings.notifications, () => toggleSetting("notifications"), Bell],
    ["Alerts", settings.alerts, () => toggleSetting("alerts"), Zap],
    ["Privacy", settings.privacy, () => toggleSetting("privacy"), Shield],
    ["Security", settings.security, () => toggleSetting("security"), Lock],
    ["Auto Download", settings.autoDownload, () => toggleSetting("autoDownload"), Download],
    ["Email Updates", settings.emailUpdates, () => toggleSetting("emailUpdates"), MessageCircle],
  ];

  function handlePasswordSubmit(e) {
    e.preventDefault();
    setPwError("");
    const res = changePassword(pwForm.currentPassword, pwForm.newPassword);
    if (!res.ok) {
      setPwError(res.error);
      return;
    }
    setPwModal(false);
    setPwForm({ currentPassword: "", newPassword: "" });
  }

  return (
    <div className="space-y-6">
      <Title
        title="Settings"
        subtitle="Control theme, notifications, password, privacy, and session preferences."
      />

      <Card>
        <div className="space-y-3">
          {rows.map(([label, enabled, action, Icon]) => (
            <button
              key={label}
              type="button"
              onClick={action}
              className="flex w-full cursor-pointer items-center justify-between rounded-2xl bg-slate-50 p-4 text-left transition hover:bg-indigo-50 dark:bg-slate-800 dark:hover:bg-slate-700"
            >
              <div className="flex items-center gap-3">
                <Icon className="text-indigo-600 dark:text-cyan-300" />
                <span className="font-black text-slate-900 dark:text-white">
                  {label}
                </span>
              </div>

              <span
                className={cls(
                  "rounded-full px-3 py-1 text-sm font-black",
                  enabled
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                    : "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                )}
              >
                {enabled ? "ON" : "OFF"}
              </span>
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-black">Account Actions</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button
            variant="secondary"
            icon={<KeyRound size={17} />}
            onClick={() => {
              setPwError("");
              setPwModal(true);
            }}
          >
            Change Password
          </Button>

          <Button
            variant="secondary"
            icon={<RotateCcw size={17} />}
            onClick={resetDemoData}
          >
            Reset Demo Data
          </Button>

          <Button
            variant="danger"
            icon={<LogOut size={17} />}
            onClick={logout}
          >
            Sign Out
          </Button>
        </div>
      </Card>

      <Modal
        open={pwModal}
        title="Change Password"
        onClose={() => setPwModal(false)}
        maxWidth="max-w-md"
      >
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          {pwError && (
            <div className="rounded-xl bg-rose-50 p-3 text-sm font-bold text-rose-600 dark:bg-rose-950/60 dark:text-rose-300">
              {pwError}
            </div>
          )}

          <label className="block text-sm font-black text-slate-600 dark:text-slate-300">
            Current Password
            <input
              type="password"
              value={pwForm.currentPassword}
              onChange={(e) =>
                setPwForm({ ...pwForm, currentPassword: e.target.value })
              }
              className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              required
            />
          </label>

          <label className="block text-sm font-black text-slate-600 dark:text-slate-300">
            New Password (min 6 characters)
            <input
              type="password"
              value={pwForm.newPassword}
              onChange={(e) =>
                setPwForm({ ...pwForm, newPassword: e.target.value })
              }
              className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm font-semibold outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              required
            />
          </label>

          <Button type="submit" className="w-full">
            Update Password
          </Button>
        </form>
      </Modal>
    </div>
  );
}
