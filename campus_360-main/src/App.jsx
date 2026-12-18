import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CampusProvider, useCampus } from "./context/CampusContext";
import { AuthScreen } from "./components/AuthScreen";
import { AssistantWidget, Navbar, Sidebar } from "./components/Layout";
import { Toast } from "./components/UI";
import { CGPA, Dashboard, Departments, Resources } from "./pages/AcademicPages";
import {
  Announcements,
  Clubs,
  Events,
  Placements,
  Profile,
  SettingsPage,
} from "./pages/CampusPages";

function MainPage({ active, setActive }) {
  const { notify } = useCampus();

  const pages = {
    dashboard: <Dashboard setActive={setActive} notify={notify} />,
    cgpa: <CGPA />,
    departments: <Departments notify={notify} />,
    clubs: <Clubs />,
    events: <Events />,
    announcements: <Announcements />,
    resources: <Resources notify={notify} />,
    placements: <Placements />,
    profile: <Profile setActive={setActive} />,
    settings: <SettingsPage />,
  };

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={active}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -14 }}
        className="p-4 lg:p-8"
      >
        {pages[active] || pages.dashboard}
      </motion.main>
    </AnimatePresence>
  );
}

function CampusAppShell() {
  const { currentUser, dark, toast } = useCampus();
  const [active, setActive] = useState("dashboard");
  const [sideOpen, setSideOpen] = useState(false);

  if (!currentUser) {
    return (
      <>
        <AuthScreen />
        <Toast text={toast} />
      </>
    );
  }

  return (
    <div className={dark ? "dark" : ""}>
      <div className="bg-soft min-h-screen text-slate-900 transition-colors dark:text-white">
        <Sidebar
          active={active}
          setActive={setActive}
          open={sideOpen}
          setOpen={setSideOpen}
        />

        <div className="lg:pl-72">
          <Navbar setActive={setActive} setSideOpen={setSideOpen} />

          <MainPage active={active} setActive={setActive} />

          <footer className="px-8 pb-8 text-center text-sm font-bold text-slate-500 dark:text-slate-400">
            Akshaya Campus360 · Logged in as {currentUser.name} ({currentUser.roll})
          </footer>
        </div>

        <AssistantWidget setActive={setActive} />
        <Toast text={toast} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <CampusProvider>
      <CampusAppShell />
    </CampusProvider>
  );
}
