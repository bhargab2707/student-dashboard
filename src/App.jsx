import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

import Sidebar from "./components/Sidebar";
import StatsCard from "./components/StatsCard";
import Attendance from "./components/Attendance";
import Notes from "./components/Notes";
import Pomodoro from "./components/Pomodoro";
import QuickActions from "./components/QuickActions";
import Analytics from "./components/Analytics";
import Auth from "./components/Auth";
import Profile from "./components/Profile";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [darkMode, setDarkMode] = useState(true);

  const [activeSection, setActiveSection] = useState("Dashboard");

  const [searchTerm, setSearchTerm] = useState("");

  const [priority, setPriority] = useState("Medium");

  const [dueDate, setDueDate] = useState("");

  const [tasks, setTasks] = useState(() => {

    const savedTasks = localStorage.getItem("tasks");

    return savedTasks
      ? JSON.parse(savedTasks)
      : [
          {
            text: "Complete DBMS Assignment",
            completed: false,
            priority: "High",
            dueDate: "2026-05-20"
          },
          {
            text: "Study React Hooks",
            completed: false,
            priority: "Medium",
            dueDate: "2026-05-25"
          }
        ];

  });

  const [newTask, setNewTask] = useState("");

  const [time, setTime] = useState(new Date());

  useEffect(() => {

    localStorage.setItem("tasks", JSON.stringify(tasks));

  }, [tasks]);

  useEffect(() => {

    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  const addTask = () => {

    if (newTask.trim() === "") return;

    const taskObject = {
      text: newTask,
      completed: false,
      priority: priority,
      dueDate: dueDate
    };

    setTasks([...tasks, taskObject]);

    toast.success("Task Added Successfully");

    setNewTask("");
    setDueDate("");

  };

  const deleteTask = (indexToDelete) => {

    const updatedTasks = tasks.filter(
      (_, index) => index !== indexToDelete
    );

    setTasks(updatedTasks);

    toast.error("Task Deleted");

  };

  const toggleComplete = (indexToToggle) => {

    const updatedTasks = [...tasks];

    updatedTasks[indexToToggle].completed =
      !updatedTasks[indexToToggle].completed;

    setTasks(updatedTasks);

    if (updatedTasks[indexToToggle].completed) {
      toast.success("Task Completed");
    } else {
      toast("Task Marked Active Again");
    }

  };

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const progress =
    tasks.length === 0
      ? 0
      : (completedTasks / tasks.length) * 100;

  const filteredTasks = tasks.filter((task) =>
    task.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPriorityColor = (priority) => {

    if (priority === "High") {
      return "bg-red-500";
    }

    if (priority === "Medium") {
      return "bg-yellow-500";
    }

    return "bg-green-500";

  };

  const isOverdue = (date) => {

    if (!date) return false;

    const today = new Date().toISOString().split("T")[0];

    return date < today;

  };

  if (!isLoggedIn) {
    return <Auth setIsLoggedIn={setIsLoggedIn} />;
  }

  return (
    <div className={`min-h-screen flex transition duration-500 ${
      darkMode
        ? "bg-gradient-to-br from-black via-gray-900 to-cyan-950 text-white"
        : "bg-gray-100 text-black"
    }`}>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#111827",
            color: "#fff",
            borderRadius: "16px",
            padding: "16px"
          }
        }}
      />

      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <div className="flex-1 p-6 md:p-10 overflow-y-auto">

        {/* Top Bar */}

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">

          <div>

            <h1 className="text-4xl md:text-5xl font-bold">
              {activeSection}
            </h1>

            <p className={`mt-3 text-base md:text-lg ${
              darkMode ? "text-gray-400" : "text-gray-600"
            }`}>
              Manage your productivity smarter.
            </p>

          </div>

          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="bg-cyan-400 text-black px-5 py-3 rounded-2xl font-semibold hover:bg-cyan-300 transition"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>

            <button
              onClick={() => setIsLoggedIn(false)}
              className="bg-red-500 px-5 py-3 rounded-2xl font-semibold hover:bg-red-400 transition"
            >
              Logout
            </button>

            <div className={`rounded-3xl px-6 md:px-8 py-5 text-center border ${
              darkMode
                ? "bg-white/5 border-cyan-400/20"
                : "bg-white border-gray-300"
            }`}>

              <h2 className="text-2xl md:text-3xl font-bold text-cyan-400">
                {time.toLocaleTimeString()}
              </h2>

              <p className={`mt-2 text-sm md:text-base ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}>
                {time.toDateString()}
              </p>

            </div>

          </div>

        </div>

        {/* Dashboard */}

        {activeSection === "Dashboard" && (

          <>

            <div className={`mt-10 p-8 rounded-3xl border ${
              darkMode
                ? "bg-white/5 border-white/10"
                : "bg-white border-gray-300"
            }`}>

              <div className="flex justify-between items-center mb-4">

                <h2 className="text-2xl font-bold">
                  Daily Progress
                </h2>

                <span className="text-cyan-400 font-bold text-xl">
                  {Math.round(progress)}%
                </span>

              </div>

              <div className={`w-full h-5 rounded-full overflow-hidden ${
                darkMode ? "bg-gray-800" : "bg-gray-300"
              }`}>

                <div
                  className="h-full bg-cyan-400 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>

              </div>

            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-12">

              <StatsCard
                title="Total Tasks"
                value={tasks.length}
                color={
                  darkMode
                    ? "bg-white/5 border-cyan-400/20 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]"
                    : "bg-white border-gray-300"
                }
              />

              <StatsCard
                title="Completed"
                value={completedTasks}
                color={
                  darkMode
                    ? "bg-white/5 border-green-400/20 hover:shadow-[0_0_30px_rgba(74,222,128,0.4)]"
                    : "bg-white border-gray-300"
                }
              />

              <StatsCard
                title="Study Hours"
                value="5.2h"
                color={
                  darkMode
                    ? "bg-white/5 border-cyan-400/20 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]"
                    : "bg-white border-gray-300"
                }
              />

            </div>

            <QuickActions
              setActiveSection={setActiveSection}
            />

            <Analytics
              totalTasks={tasks.length}
              completedTasks={completedTasks}
            />

          </>

        )}

        {/* Tasks */}

        {activeSection === "Tasks" && (

          <div className="mt-14">

            <h2 className="text-3xl font-bold mb-6">
              Task Manager
            </h2>

            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full mb-6 rounded-2xl px-5 py-4 outline-none border ${
                darkMode
                  ? "bg-white/5 border-white/10 focus:border-cyan-400"
                  : "bg-white border-gray-300"
              }`}
            />

            <div className="grid md:grid-cols-4 gap-4 mb-8">

              <input
                type="text"
                placeholder="Enter a new task..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                className={`rounded-2xl px-5 py-4 outline-none border ${
                  darkMode
                    ? "bg-white/5 border-white/10 focus:border-cyan-400"
                    : "bg-white border-gray-300"
                }`}
              />

              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className={`rounded-2xl px-5 py-4 border outline-none ${
                  darkMode
                    ? "bg-gray-900 border-white/10"
                    : "bg-white border-gray-300"
                }`}
              >

                <option>High</option>
                <option>Medium</option>
                <option>Low</option>

              </select>

              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className={`rounded-2xl px-5 py-4 border outline-none ${
                  darkMode
                    ? "bg-gray-900 border-white/10"
                    : "bg-white border-gray-300"
                }`}
              />

              <button
                onClick={addTask}
                className="bg-cyan-400 text-black px-6 rounded-2xl font-semibold hover:bg-cyan-300 transition"
              >
                Add
              </button>

            </div>

            <div className="space-y-4">

              {filteredTasks.map((task, index) => (

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={index}
                  className={`p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition border ${
                    isOverdue(task.dueDate) && !task.completed
                      ? "border-red-500 bg-red-500/10"
                      : task.completed
                      ? "bg-green-500/10 border-green-400/30"
                      : darkMode
                      ? "bg-white/5 border-white/10 hover:border-cyan-400/30"
                      : "bg-white border-gray-300"
                  }`}
                >

                  <div className="flex items-start gap-4">

                    <div
                      className={`w-4 h-4 mt-2 rounded-full ${getPriorityColor(task.priority)}`}
                    ></div>

                    <div>

                      <h3
                        className={`text-xl font-semibold ${
                          task.completed
                            ? "line-through text-gray-400"
                            : ""
                        }`}
                      >
                        {task.text}
                      </h3>

                      <p className="text-sm text-gray-400 mt-1">
                        Priority: {task.priority}
                      </p>

                      <p className={`text-sm mt-1 ${
                        isOverdue(task.dueDate) && !task.completed
                          ? "text-red-400"
                          : "text-gray-400"
                      }`}>
                        Due: {task.dueDate || "No date"}
                      </p>

                    </div>

                  </div>

                  <div className="flex gap-3">

                    <button
                      onClick={() => toggleComplete(index)}
                      className={`px-5 py-2 rounded-xl font-semibold transition ${
                        task.completed
                          ? "bg-yellow-500 hover:bg-yellow-400"
                          : "bg-green-500 hover:bg-green-400"
                      }`}
                    >
                      {task.completed ? "Undo" : "Done"}
                    </button>

                    <button
                      onClick={() => deleteTask(index)}
                      className="bg-red-500 px-5 py-2 rounded-xl font-semibold hover:bg-red-400 transition"
                    >
                      Delete
                    </button>

                  </div>

                </motion.div>

              ))}

            </div>

          </div>

        )}

        {activeSection === "Attendance" && (
          <Attendance />
        )}

        {activeSection === "Notes" && (
          <Notes />
        )}

        {activeSection === "Pomodoro" && (
          <Pomodoro />
        )}

        {activeSection === "Profile" && (
          <Profile />
        )}

      </div>

    </div>
  );
}

export default App;