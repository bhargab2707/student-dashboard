import { motion } from "framer-motion";

function Sidebar({ activeSection, setActiveSection }) {

  const menuItems = [
    "Dashboard",
    "Tasks",
    "Attendance",
    "Pomodoro",
    "Notes",
    "Profile"
  ];

  return (

    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-20 md:w-64 min-h-screen p-4 md:p-6 border-r bg-white/5 border-white/10 transition-all duration-300"
    >

      <h1 className="hidden md:block text-3xl font-bold text-cyan-400 mb-10">
        StudySync
      </h1>

      <div className="space-y-4">

        {menuItems.map((item) => (

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            key={item}
            onClick={() => setActiveSection(item)}
            className={`w-full text-left px-2 md:px-4 py-3 rounded-xl transition text-sm md:text-base ${
              activeSection === item
                ? "bg-cyan-400 text-black font-semibold"
                : "hover:bg-cyan-400/20"
            }`}
          >

            <span className="hidden md:inline">
              {item}
            </span>

            <span className="md:hidden">
              {item.charAt(0)}
            </span>

          </motion.button>

        ))}

      </div>

    </motion.div>

  );
}

export default Sidebar;