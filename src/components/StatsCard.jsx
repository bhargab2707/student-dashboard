import { motion } from "framer-motion";

function StatsCard({ title, value, color }) {

  return (

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      className={`p-8 rounded-3xl border transition duration-300 ${color}`}
    >

      <h2 className="text-lg text-gray-400">
        {title}
      </h2>

      <h1 className="text-5xl font-bold mt-4">
        {value}
      </h1>

    </motion.div>

  );
}

export default StatsCard;