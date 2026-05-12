import { motion } from "framer-motion";

function Profile() {

  const skills = [
    "React",
    "JavaScript",
    "Node.js",
    "DBMS",
    "DSA",
    "Python"
  ];

  return (

    <div className="mt-14">

      <h2 className="text-4xl font-bold mb-10">
        Student Profile
      </h2>

      {/* Profile Card */}

      <motion.div
        whileHover={{ scale: 1.01 }}
        className="bg-white/5 border border-cyan-400/20 rounded-3xl p-10"
      >

        <div className="flex flex-col md:flex-row items-center gap-10">

          {/* Avatar */}

          <div className="w-36 h-36 rounded-full bg-cyan-400 flex items-center justify-center text-5xl font-bold text-black">

            B

          </div>

          {/* Details */}

          <div className="flex-1">

            <h1 className="text-4xl font-bold text-cyan-400">
              Bhargab Protim Borah
            </h1>

            <p className="text-gray-400 mt-3 text-lg">
              BTech CSE Student
            </p>

            <p className="text-gray-400 mt-2">
              Assam Kaziranga University
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              {skills.map((skill, index) => (

                <span
                  key={index}
                  className="bg-cyan-400/20 border border-cyan-400/30 text-cyan-400 px-4 py-2 rounded-2xl"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

        </div>

      </motion.div>

      {/* Goals Section */}

      <div className="grid md:grid-cols-3 gap-8 mt-10">

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8"
        >

          <h3 className="text-cyan-400 text-2xl font-bold">
            Current Goal
          </h3>

          <p className="text-gray-300 mt-6 text-lg">
            Become a Full Stack Developer
          </p>

        </motion.div>

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white/5 border border-green-400/20 rounded-3xl p-8"
        >

          <h3 className="text-green-400 text-2xl font-bold">
            Projects Completed
          </h3>

          <h1 className="text-6xl font-bold mt-6">
            5
          </h1>

        </motion.div>

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white/5 border border-purple-400/20 rounded-3xl p-8"
        >

          <h3 className="text-purple-400 text-2xl font-bold">
            Learning Progress
          </h3>

          <h1 className="text-6xl font-bold mt-6">
            78%
          </h1>

        </motion.div>

      </div>

    </div>

  );
}

export default Profile;