import { useState } from "react";
import { motion } from "framer-motion";

function Attendance() {

  const [totalClasses, setTotalClasses] = useState("100");

  const [attendedClasses, setAttendedClasses] = useState("87");

  const total = Number(totalClasses);

  const attended = Number(attendedClasses);

  const attendancePercentage =
    total === 0
      ? 0
      : ((attended / total) * 100).toFixed(1);

  const minimumAttendance = 75;

  let classesNeeded = 0;

  if (attendancePercentage < minimumAttendance) {

    classesNeeded = Math.ceil(
      (
        minimumAttendance * total -
        100 * attended
      ) / (100 - minimumAttendance)
    );

  }

  return (

    <div className="mt-14">

      <h2 className="text-4xl font-bold mb-10">
        Attendance Tracker
      </h2>

      {/* Input Section */}

      <div className="grid md:grid-cols-2 gap-6 mb-10">

        <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-6">

          <label className="block text-cyan-400 text-lg mb-3">
            Total Classes
          </label>

          <input
            type="number"
            value={totalClasses}
            onChange={(e) =>
              setTotalClasses(e.target.value)
            }
            className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 outline-none text-white focus:border-cyan-400"
          />

        </div>

        <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-6">

          <label className="block text-cyan-400 text-lg mb-3">
            Attended Classes
          </label>

          <input
            type="number"
            value={attendedClasses}
            onChange={(e) =>
              setAttendedClasses(e.target.value)
            }
            className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 outline-none text-white focus:border-cyan-400"
          />

        </div>

      </div>

      {/* Analytics Cards */}

      <div className="grid md:grid-cols-3 gap-8">

        {/* Attendance Percentage */}

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8"
        >

          <h3 className="text-cyan-400 text-2xl font-bold">
            Current Attendance
          </h3>

          <h1 className="text-6xl font-bold mt-6">
            {attendancePercentage}%
          </h1>

        </motion.div>

        {/* Classes Needed */}

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white/5 border border-green-400/20 rounded-3xl p-8"
        >

          <h3 className="text-green-400 text-2xl font-bold">
            Classes Needed
          </h3>

          <h1 className="text-6xl font-bold mt-6">
            {classesNeeded > 0 ? classesNeeded : 0}
          </h1>

        </motion.div>

        {/* Status */}

        <motion.div
          whileHover={{ scale: 1.03 }}
          className={`rounded-3xl p-8 border ${
            attendancePercentage >= minimumAttendance
              ? "bg-green-500/10 border-green-400/30"
              : "bg-red-500/10 border-red-400/30"
          }`}
        >

          <h3 className={`text-2xl font-bold ${
            attendancePercentage >= minimumAttendance
              ? "text-green-400"
              : "text-red-400"
          }`}>
            Attendance Status
          </h3>

          <h1 className="text-4xl font-bold mt-6">

            {attendancePercentage >= minimumAttendance
              ? "Safe"
              : "Low Attendance"}

          </h1>

        </motion.div>

      </div>

      {/* Progress Bar */}

      <div className="mt-12 bg-white/5 border border-cyan-400/20 rounded-3xl p-8">

        <div className="flex justify-between mb-4">

          <h3 className="text-2xl font-bold">
            Attendance Progress
          </h3>

          <span className="text-cyan-400 text-xl font-bold">
            {attendancePercentage}%
          </span>

        </div>

        <div className="w-full h-6 bg-gray-800 rounded-full overflow-hidden">

          <div
            className={`h-full transition-all duration-500 ${
              attendancePercentage >= minimumAttendance
                ? "bg-cyan-400"
                : "bg-red-500"
            }`}
            style={{
              width: `${attendancePercentage}%`
            }}
          ></div>

        </div>

      </div>

    </div>

  );
}

export default Attendance;