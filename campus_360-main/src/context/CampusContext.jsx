import React, { createContext, useContext, useEffect, useState } from "react";
import {
  announcements,
  blocks as initialBlocks,
  clubs as initialClubs,
  defaultSettings,
  demoAccounts,
  initialMessages,
} from "../data/campusCatalog";

const STORAGE_KEYS = {
  users: "campus360_v2_users",
  session: "campus360_v2_session",
  clubs: "campus360_v2_clubs",
  departments: "campus360_v2_departments",
  dark: "campus360_v2_dark",
};

const CampusContext = createContext(null);

function readJSON(key, fallback, storage = window.localStorage) {
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value, storage = window.localStorage) {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

function normalizeUser(user) {
  return {
    skills: [],
    achievements: [],
    certificates: [],
    joinedClubs: [],
    joinedDepartments: [],
    favoriteClubs: [],
    registeredEvents: [],
    appliedPlacements: [],
    readAnnouncements: [],
    bookmarkedResources: [],
    settings: { ...defaultSettings },
    messages: initialMessages,
    cgpaSubjects: [
      { name: "Engineering Mathematics", grade: "O", credit: 4 },
      { name: "AI Foundations", grade: "A+", credit: 3 },
      { name: "Python Programming", grade: "O", credit: 4 },
      { name: "Data Structures", grade: "A+", credit: 3 },
      { name: "Communication Skills", grade: "A", credit: 2 },
    ],
    cgpaHistory: [],
    ...user,
  };
}

export function CampusProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const saved = readJSON(STORAGE_KEYS.users, null);
    if (Array.isArray(saved) && saved.length > 0) {
      const cleaned = saved
        .filter((u) => u.id !== "stu-717824i304" && u.roll?.toUpperCase() !== "717824I304")
        .map(normalizeUser);
      if (cleaned.length > 0) return cleaned;
    }
    return demoAccounts.map(normalizeUser);
  });

  const [sessionId, setSessionId] = useState(() => {
    const localSession = readJSON(STORAGE_KEYS.session, null, window.localStorage);
    if (localSession?.userId) return localSession.userId;
    const tempSession = readJSON(STORAGE_KEYS.session, null, window.sessionStorage);
    return tempSession?.userId || null;
  });

  const [clubs, setClubs] = useState(() => {
    const saved = readJSON(STORAGE_KEYS.clubs, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : initialClubs;
  });

  const [departments, setDepartments] = useState(() => {
    const saved = readJSON(STORAGE_KEYS.departments, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : initialBlocks;
  });

  const [dark, setDark] = useState(() => {
    return Boolean(readJSON(STORAGE_KEYS.dark, false));
  });

  const [toast, setToast] = useState("");
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    function handleBeforeInstall(e) {
      e.preventDefault();
      setDeferredPrompt(e);
    }
    function handleInstalled() {
      setDeferredPrompt(null);
      notify("Campus360 app installed!");
    }
    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  async function installApp() {
    if (!deferredPrompt) return false;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
      notify("Installing Campus360...");
      return true;
    }
    return false;
  }

  useEffect(() => {
    writeJSON(STORAGE_KEYS.users, users);
  }, [users]);

  useEffect(() => {
    writeJSON(STORAGE_KEYS.clubs, clubs);
  }, [clubs]);

  useEffect(() => {
    writeJSON(STORAGE_KEYS.departments, departments);
  }, [departments]);

  useEffect(() => {
    writeJSON(STORAGE_KEYS.dark, dark);
  }, [dark]);

  const currentUser = users.find((u) => u.id === sessionId) || null;

  function notify(message) {
    setToast(message);
    window.clearTimeout(window.__campusToast);
    window.__campusToast = window.setTimeout(() => setToast(""), 2600);
  }

  function updateCurrentUser(updater) {
    if (!sessionId) return;
    setUsers((prev) =>
      prev.map((user) => {
        if (user.id !== sessionId) return user;
        const patch = typeof updater === "function" ? updater(user) : updater;
        return normalizeUser({ ...user, ...patch });
      })
    );
  }

  function login(identifier, password, rememberMe = true) {
    const cleanId = identifier.trim().toLowerCase();
    if (!cleanId || !password) {
      return { ok: false, error: "Please enter your email/roll number and password." };
    }

    const found = users.find(
      (u) =>
        u.email.toLowerCase() === cleanId || u.roll.toLowerCase() === cleanId
    );

    if (!found) {
      return { ok: false, error: "No account found with that email or roll number." };
    }

    if (found.password !== password) {
      return { ok: false, error: "Incorrect password. Please try again." };
    }

    setSessionId(found.id);
    if (rememberMe) {
      writeJSON(STORAGE_KEYS.session, { userId: found.id }, window.localStorage);
      window.sessionStorage.removeItem(STORAGE_KEYS.session);
    } else {
      writeJSON(STORAGE_KEYS.session, { userId: found.id }, window.sessionStorage);
      window.localStorage.removeItem(STORAGE_KEYS.session);
    }

    notify(`Welcome back, ${found.name}!`);
    return { ok: true };
  }

  function register(form) {
    const name = form.name.trim();
    const roll = form.roll.trim().toUpperCase();
    const email = form.email.trim().toLowerCase();
    const password = form.password;
    const departmentName = form.department.trim();

    if (!name || !roll || !email || !password) {
      return { ok: false, error: "All required fields must be filled in." };
    }
    if (!email.includes("@") || !email.includes(".")) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (password.length < 6) {
      return { ok: false, error: "Password must be at least 6 characters long." };
    }
    if (password !== form.confirmPassword) {
      return { ok: false, error: "Passwords do not match." };
    }

    const exists = users.some(
      (u) => u.email.toLowerCase() === email || u.roll.toLowerCase() === roll.toLowerCase()
    );
    if (exists) {
      return { ok: false, error: "An account with this email or roll number already exists." };
    }

    const matchedDept = departments.find(
      (d) =>
        d.title.toLowerCase() === departmentName.toLowerCase() ||
        d.block.toLowerCase() === departmentName.toLowerCase()
    );

    const newUser = normalizeUser({
      id: `stu-${Date.now()}`,
      name,
      roll,
      role: form.role || "Student",
      year: form.year || "First Year",
      section: form.section || "A",
      department: departmentName || "Artificial Intelligence and Data Science",
      batch: "2024 - 2028",
      cgpa: "8.50",
      attendance: "95%",
      email,
      password,
      skills: ["Communication", "Problem Solving"],
      achievements: ["Campus360 Member"],
      certificates: [],
      joinedClubs: [],
      joinedDepartments: matchedDept ? [matchedDept.id] : [],
    });

    if (matchedDept) {
      setDepartments((prev) =>
        prev.map((d) =>
          d.id === matchedDept.id ? { ...d, students: d.students + 1 } : d
        )
      );
    }

    setUsers((prev) => [...prev, newUser]);
    setSessionId(newUser.id);
    writeJSON(STORAGE_KEYS.session, { userId: newUser.id }, window.localStorage);
    notify(`Account created! Welcome, ${newUser.name}.`);
    return { ok: true };
  }

  function logout() {
    setSessionId(null);
    window.localStorage.removeItem(STORAGE_KEYS.session);
    window.sessionStorage.removeItem(STORAGE_KEYS.session);
    notify("Signed out successfully");
  }

  function resetPassword(roll, email, newPassword) {
    const cleanRoll = roll.trim().toLowerCase();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanRoll || !cleanEmail || newPassword.length < 6) {
      return {
        ok: false,
        error: "Enter matching roll number, email, and a new password (6+ chars).",
      };
    }
    const target = users.find(
      (u) =>
        u.roll.toLowerCase() === cleanRoll && u.email.toLowerCase() === cleanEmail
    );
    if (!target) {
      return { ok: false, error: "Roll number and email did not match any account." };
    }
    setUsers((prev) =>
      prev.map((u) => (u.id === target.id ? { ...u, password: newPassword } : u))
    );
    notify("Password reset successful. You can sign in now.");
    return { ok: true };
  }

  function changePassword(currentPassword, newPassword) {
    if (!currentUser) return { ok: false, error: "Not signed in." };
    if (currentUser.password !== currentPassword) {
      return { ok: false, error: "Current password is incorrect." };
    }
    if (newPassword.length < 6) {
      return { ok: false, error: "New password must be at least 6 characters." };
    }
    updateCurrentUser({ password: newPassword });
    notify("Password updated successfully");
    return { ok: true };
  }

  function toggleJoinClub(clubId) {
    if (!currentUser) return;
    const isJoined = currentUser.joinedClubs.includes(clubId);
    const club = clubs.find((c) => c.id === clubId);

    updateCurrentUser((user) => ({
      joinedClubs: isJoined
        ? user.joinedClubs.filter((id) => id !== clubId)
        : [...user.joinedClubs, clubId],
    }));

    setClubs((prev) =>
      prev.map((c) =>
        c.id === clubId
          ? { ...c, members: Math.max(0, c.members + (isJoined ? -1 : 1)) }
          : c
      )
    );

    if (club) {
      notify(isJoined ? `Left ${club.name}` : `Joined ${club.name}`);
    }
  }

  function toggleFavClub(clubId) {
    if (!currentUser) return;
    const isFav = currentUser.favoriteClubs.includes(clubId);
    updateCurrentUser((user) => ({
      favoriteClubs: isFav
        ? user.favoriteClubs.filter((id) => id !== clubId)
        : [...user.favoriteClubs, clubId],
    }));
    notify(isFav ? "Removed from favorites" : "Added to favorites");
  }

  function addClub({ name, icon, category, schedule, venue, coordinator, description, autoJoin }) {
    const cleanName = name.trim();
    if (!cleanName) return { ok: false, error: "Club name is required." };
    const exists = clubs.some(
      (c) => c.name.toLowerCase() === cleanName.toLowerCase()
    );
    if (exists) return { ok: false, error: "A club with this name already exists." };

    const newClub = {
      id: `${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`,
      name: cleanName,
      icon: icon || "✨",
      category: category.trim() || "Student Community",
      schedule: schedule.trim() || "Every Friday · 04:00 PM",
      venue: venue.trim() || "Student Activity Center",
      coordinator: coordinator.trim() || currentUser?.name || "Student Lead",
      members: autoJoin ? 1 : 0,
      description:
        description.trim() ||
        `${cleanName} brings students together for collaboration, workshops and events.`,
      isCustom: true,
    };

    setClubs((prev) => [newClub, ...prev]);
    if (autoJoin && currentUser) {
      updateCurrentUser((user) => ({
        joinedClubs: [...user.joinedClubs, newClub.id],
      }));
    }
    notify(`Added ${newClub.name}${autoJoin ? " and joined!" : ""}`);
    return { ok: true, club: newClub };
  }

  function toggleJoinDepartment(deptId) {
    if (!currentUser) return;
    const isJoined = currentUser.joinedDepartments.includes(deptId);
    const dept = departments.find((d) => d.id === deptId);

    updateCurrentUser((user) => ({
      joinedDepartments: isJoined
        ? user.joinedDepartments.filter((id) => id !== deptId)
        : [...user.joinedDepartments, deptId],
    }));

    setDepartments((prev) =>
      prev.map((d) =>
        d.id === deptId
          ? { ...d, students: Math.max(0, d.students + (isJoined ? -1 : 1)) }
          : d
      )
    );

    if (dept) {
      notify(
        isJoined
          ? `Left ${dept.block} (${dept.title})`
          : `Joined ${dept.block} (${dept.title})`
      );
    }
  }

  function addDepartment({
    block,
    title,
    category,
    badge,
    hod,
    description,
    faculty,
    totalClasses,
    subjects,
    labs,
    color,
    autoJoin,
  }) {
    const cleanBlock = block.trim();
    const cleanTitle = title.trim();
    if (!cleanBlock || !cleanTitle) {
      return { ok: false, error: "Block/Code and Department Name are required." };
    }

    const exists = departments.some(
      (d) =>
        d.title.toLowerCase() === cleanTitle.toLowerCase() ||
        d.block.toLowerCase() === cleanBlock.toLowerCase()
    );
    if (exists) {
      return { ok: false, error: "A department with that block or title already exists." };
    }

    const subjectList = subjects
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const labList = labs
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const newDept = {
      id: `${cleanBlock.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`,
      block: cleanBlock,
      title: cleanTitle,
      category: category || "Academic",
      badge: badge.trim() || "Department",
      color: color || "from-indigo-500 to-cyan-500",
      description:
        description.trim() ||
        `${cleanTitle} department offering specialized courses, labs, and research guidance.`,
      faculty: Number(faculty) || 12,
      students: autoJoin ? 1 : 0,
      totalClasses: Number(totalClasses) || 6,
      hod: hod.trim() || "Department HOD",
      mapZone: `${cleanBlock} Wing · Main Academic Campus`,
      directions: `Follow campus signage from the Central Plaza to ${cleanBlock}.`,
      floors: [
        {
          name: "Ground Floor",
          classes: [`${cleanBlock} 101`, `${cleanBlock} 102`],
          subjects: subjectList.length ? subjectList : ["Core Fundamentals", "Lab Practice"],
        },
      ],
      labs: labList.length ? labList : [`${cleanTitle} Lab`, "Project Studio"],
      timetable: [
        {
          day: "Mon",
          slots: [
            `09:00 ${subjectList[0] || "Core Lecture"}`,
            `11:00 ${labList[0] || "Department Lab"}`,
          ],
        },
        {
          day: "Tue",
          slots: [
            `10:00 ${subjectList[1] || "Seminar"}`,
            "02:00 Mentoring Session",
          ],
        },
      ],
      facultyList: [
        { name: hod.trim() || "Department HOD", role: "Head of Department", cabin: `${cleanBlock} 100` },
      ],
      isCustom: true,
    };

    setDepartments((prev) => [newDept, ...prev]);
    if (autoJoin && currentUser) {
      updateCurrentUser((user) => ({
        joinedDepartments: [...user.joinedDepartments, newDept.id],
      }));
    }
    notify(`Added ${newDept.block} - ${newDept.title}${autoJoin ? " and joined!" : ""}`);
    return { ok: true, department: newDept };
  }

  function toggleRegisterEvent(eventName) {
    if (!currentUser) return;
    const isReg = currentUser.registeredEvents.includes(eventName);
    updateCurrentUser((user) => ({
      registeredEvents: isReg
        ? user.registeredEvents.filter((e) => e !== eventName)
        : [...user.registeredEvents, eventName],
    }));
    notify(isReg ? `Cancelled registration for ${eventName}` : `Registered for ${eventName}`);
  }

  function toggleReadAnnouncement(title) {
    if (!currentUser) return;
    const isRead = currentUser.readAnnouncements.includes(title);
    updateCurrentUser((user) => ({
      readAnnouncements: isRead
        ? user.readAnnouncements.filter((t) => t !== title)
        : [...user.readAnnouncements, title],
    }));
    notify(isRead ? `${title} marked as unread` : `${title} marked as read`);
  }

  function markAllAnnouncementsRead() {
    if (!currentUser) return;
    updateCurrentUser({
      readAnnouncements: announcements.map((a) => a.title),
    });
    notify("All announcements marked as read");
  }

  function toggleApplyPlacement(company) {
    if (!currentUser) return;
    const isApplied = currentUser.appliedPlacements.includes(company);
    updateCurrentUser((user) => ({
      appliedPlacements: isApplied
        ? user.appliedPlacements.filter((c) => c !== company)
        : [...user.appliedPlacements, company],
    }));
    notify(
      isApplied
        ? `Withdrew application from ${company}`
        : `Application submitted to ${company}`
    );
  }

  function toggleBookmarkResource(name) {
    if (!currentUser) return;
    const isSaved = currentUser.bookmarkedResources.includes(name);
    updateCurrentUser((user) => ({
      bookmarkedResources: isSaved
        ? user.bookmarkedResources.filter((r) => r !== name)
        : [...user.bookmarkedResources, name],
    }));
    notify(isSaved ? "Bookmark removed" : "Bookmarked resource");
  }

  function toggleSetting(key) {
    if (!currentUser) return;
    const nextVal = !currentUser.settings[key];
    updateCurrentUser((user) => ({
      settings: { ...user.settings, [key]: nextVal },
    }));
    notify(`${key} ${nextVal ? "enabled" : "disabled"}`);
  }

  function replyToMessage(msgId, text) {
    if (!currentUser || !text.trim()) return;
    updateCurrentUser((user) => ({
      messages: user.messages.map((m) =>
        m.id === msgId
          ? {
              ...m,
              unread: false,
              replies: [
                ...m.replies,
                { from: user.name, text: text.trim(), time: "Just now" },
              ],
            }
          : m
      ),
    }));
    notify("Reply sent");
  }

  function markMessageRead(msgId) {
    if (!currentUser) return;
    updateCurrentUser((user) => ({
      messages: user.messages.map((m) =>
        m.id === msgId ? { ...m, unread: false } : m
      ),
    }));
  }

  function saveCgpaSubjects(subjects) {
    updateCurrentUser({ cgpaSubjects: subjects });
  }

  function saveCgpaToProfile(cgpaValue, subjects) {
    updateCurrentUser((user) => ({
      cgpa: String(cgpaValue),
      cgpaSubjects: subjects,
      cgpaHistory: [
        {
          id: Date.now(),
          date: new Date().toLocaleDateString(),
          cgpa: String(cgpaValue),
          subjectCount: subjects.length,
        },
        ...(user.cgpaHistory || []).slice(0, 4),
      ],
    }));
    notify(`Profile CGPA updated to ${cgpaValue}`);
  }

  function resetDemoData() {
    setClubs(initialClubs);
    setDepartments(initialBlocks);
    setUsers(demoAccounts.map(normalizeUser));
    setSessionId(demoAccounts[0].id);
    writeJSON(STORAGE_KEYS.session, { userId: demoAccounts[0].id }, window.localStorage);
    notify("Demo data restored to defaults");
  }

  return (
    <CampusContext.Provider
      value={{
        currentUser,
        users,
        clubs,
        departments,
        dark,
        setDark,
        toast,
        notify,
        login,
        register,
        logout,
        resetPassword,
        changePassword,
        updateCurrentUser,
        toggleJoinClub,
        toggleFavClub,
        addClub,
        toggleJoinDepartment,
        addDepartment,
        toggleRegisterEvent,
        toggleReadAnnouncement,
        markAllAnnouncementsRead,
        toggleApplyPlacement,
        toggleBookmarkResource,
        toggleSetting,
        replyToMessage,
        markMessageRead,
        saveCgpaSubjects,
        saveCgpaToProfile,
        resetDemoData,
        canInstall: Boolean(deferredPrompt),
        installApp,
      }}
    >
      {children}
    </CampusContext.Provider>
  );
}

export function useCampus() {
  const ctx = useContext(CampusContext);
  if (!ctx) throw new Error("useCampus must be used inside CampusProvider");
  return ctx;
}
