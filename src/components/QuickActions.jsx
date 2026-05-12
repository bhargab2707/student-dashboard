import { motion } from "framer-motion";

function QuickActions({ setActiveSection }) {

  const actions = [
    {
      title: "Manage Tasks",
      section: "Tasks",
      emoji: "📋"
    },
    {
      title: "Track Attendance",
      section: "Attendance",
      emoji: "📊"
    },
    {
      title: "Open Notes",
      section: "Notes",
      emoji: "📝"
    },
    {
      title: "Start Pomodoro",
      section: "Pomodoro",
      emoji: "⏳"
    }
  ];

  return (

    <div className="mt-14">

      <h2 className="text-3xl font-bold mb-8">
        Quick Actions
      </h2>

      <div className="grid md:grid-cols-4 gap-6">

        {actions.map((action, index) => (

          <motion.button
            key={action.title}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 30px rgba(34,211,238,0.4)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveSection(action.section)}
            className="bg-white/5 border border-cyan-400/20 p-8 rounded-3xl transition duration-300 text-left"
          >

            <div className="text-5xl mb-5">
              {action.emoji}
            </div>

            <h3 className="text-2xl font-bold text-cyan-400">
              {action.title}
            </h3>

          </motion.button>

        ))}

      </div>

    </div>

  );
}

export default QuickActions;