import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

function Pomodoro() {

  const [minutes, setMinutes] = useState(25);

  const [seconds, setSeconds] = useState(0);

  const [isRunning, setIsRunning] = useState(false);

  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  const [customMinutes, setCustomMinutes] = useState("25");

  useEffect(() => {

    let timer;

    if (isRunning) {

      timer = setInterval(() => {

        if (seconds > 0) {

          setSeconds(seconds - 1);

        }

        else {

          if (minutes === 0) {

            clearInterval(timer);

            setIsRunning(false);

            setSessionsCompleted(
              (prev) => prev + 1
            );

            toast.success("Pomodoro Session Completed!");

          }

          else {

            setMinutes(minutes - 1);

            setSeconds(59);

          }

        }

      }, 1000);

    }

    return () => clearInterval(timer);

  }, [isRunning, minutes, seconds]);

  const startTimer = () => {

    setIsRunning(true);

  };

  const pauseTimer = () => {

    setIsRunning(false);

  };

  const resetTimer = () => {

    setIsRunning(false);

    setMinutes(Number(customMinutes) || 0);

    setSeconds(0);

  };

  const applyCustomTime = () => {

    setMinutes(Number(customMinutes) || 0);

    setSeconds(0);

    setIsRunning(false);

  };

  return (

    <div className="mt-14">

      <h2 className="text-4xl font-bold mb-10">
        Pomodoro Timer
      </h2>

      {/* Main Timer */}

      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-white/5 border border-cyan-400/20 rounded-3xl p-10 text-center"
      >

        <h1 className="text-7xl md:text-8xl font-bold text-cyan-400">

          {String(minutes).padStart(2, "0")}:
          {String(seconds).padStart(2, "0")}

        </h1>

        <div className="flex flex-wrap justify-center gap-4 mt-10">

          <button
            onClick={startTimer}
            className="bg-green-500 px-6 py-3 rounded-2xl font-semibold hover:bg-green-400 transition"
          >
            Start
          </button>

          <button
            onClick={pauseTimer}
            className="bg-yellow-500 px-6 py-3 rounded-2xl font-semibold hover:bg-yellow-400 transition"
          >
            Pause
          </button>

          <button
            onClick={resetTimer}
            className="bg-red-500 px-6 py-3 rounded-2xl font-semibold hover:bg-red-400 transition"
          >
            Reset
          </button>

        </div>

      </motion.div>

      {/* Custom Timer */}

      <div className="mt-10 grid md:grid-cols-2 gap-8">

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8"
        >

          <h3 className="text-2xl font-bold text-cyan-400 mb-6">
            Custom Duration
          </h3>

          <input
            type="number"
            min="1"
            value={customMinutes}
            onChange={(e) =>
              setCustomMinutes(e.target.value)
            }
            className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 outline-none text-white focus:border-cyan-400"
          />

          <button
            onClick={applyCustomTime}
            className="mt-6 bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold hover:bg-cyan-300 transition"
          >
            Apply Time
          </button>

        </motion.div>

        {/* Session Stats */}

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white/5 border border-green-400/20 rounded-3xl p-8"
        >

          <h3 className="text-2xl font-bold text-green-400 mb-6">
            Sessions Completed
          </h3>

          <h1 className="text-7xl font-bold">
            {sessionsCompleted}
          </h1>

          <p className="text-gray-400 mt-4">
            Keep your study streak alive.
          </p>

        </motion.div>

      </div>

    </div>

  );
}

export default Pomodoro;