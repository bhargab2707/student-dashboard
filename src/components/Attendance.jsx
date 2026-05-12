function Attendance() {

  return (

    <div className="mt-10">

      <h2 className="text-4xl font-bold mb-6">
        Attendance Tracker
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="bg-white/5 border border-cyan-400/20 p-8 rounded-3xl">

          <h3 className="text-2xl font-bold text-cyan-400 mb-4">
            Current Attendance
          </h3>

          <p className="text-6xl font-bold">
            87%
          </p>

        </div>

        <div className="bg-white/5 border border-green-400/20 p-8 rounded-3xl">

          <h3 className="text-2xl font-bold text-green-400 mb-4">
            Classes Needed
          </h3>

          <p className="text-6xl font-bold">
            4
          </p>

        </div>

      </div>

    </div>

  );
}

export default Attendance;