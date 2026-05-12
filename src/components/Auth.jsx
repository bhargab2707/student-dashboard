import { useState } from "react";
import { motion } from "framer-motion";

function Auth({ setIsLoggedIn }) {

  const [isSignup, setIsSignup] = useState(false);

  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-cyan-950 flex items-center justify-center p-6">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/5 border border-cyan-400/20 rounded-3xl p-10 backdrop-blur-md"
      >

        <h1 className="text-4xl font-bold text-cyan-400 text-center mb-8">
          StudySync
        </h1>

        <h2 className="text-2xl font-bold text-white text-center mb-8">
          {isSignup ? "Create Account" : "Welcome Back"}
        </h2>

        <div className="space-y-5">

          {isSignup && (

            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none text-white focus:border-cyan-400"
            />

          )}

          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none text-white focus:border-cyan-400"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none text-white focus:border-cyan-400"
          />

          <button
            onClick={() => setIsLoggedIn(true)}
            className="w-full bg-cyan-400 text-black py-4 rounded-2xl font-bold hover:bg-cyan-300 transition"
          >
            {isSignup ? "Create Account" : "Login"}
          </button>

        </div>

        <p className="text-gray-400 text-center mt-8">

          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"
          }

          <button
            onClick={() => setIsSignup(!isSignup)}
            className="text-cyan-400 ml-2 hover:underline"
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>

        </p>

      </motion.div>

    </div>

  );
}

export default Auth;