import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

function Notes() {

  const [notes, setNotes] = useState(() => {

    const savedNotes = localStorage.getItem("notes");

    return savedNotes
      ? JSON.parse(savedNotes)
      : [];

  });

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  useEffect(() => {

    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    );

  }, [notes]);

  const addNote = () => {

    if (
      title.trim() === "" ||
      content.trim() === ""
    ) {
      return;
    }

    const newNote = {
      id: Date.now(),
      title: title,
      content: content
    };

    setNotes([newNote, ...notes]);

    toast.success("Note Saved");

    setTitle("");
    setContent("");

  };

  const deleteNote = (id) => {

    const updatedNotes = notes.filter(
      (note) => note.id !== id
    );

    setNotes(updatedNotes);

    toast.error("Note Deleted");

  };

  return (

    <div className="mt-14">

      <h2 className="text-4xl font-bold mb-10">
        Smart Notes
      </h2>

      {/* Add Note Section */}

      <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8 mb-10">

        <input
          type="text"
          placeholder="Note Title..."
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="w-full mb-5 bg-black/30 border border-white/10 rounded-2xl px-5 py-4 outline-none text-white focus:border-cyan-400"
        />

        <textarea
          rows="6"
          placeholder="Write your notes here..."
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
          className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 outline-none text-white focus:border-cyan-400 resize-none"
        ></textarea>

        <button
          onClick={addNote}
          className="mt-6 bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold hover:bg-cyan-300 transition"
        >
          Save Note
        </button>

      </div>

      {/* Notes Grid */}

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

        {notes.length === 0 ? (

          <div className="text-gray-400 text-lg">
            No notes yet.
          </div>

        ) : (

          notes.map((note) => (

            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 border border-cyan-400/20 rounded-3xl p-6"
            >

              <h3 className="text-2xl font-bold text-cyan-400 mb-4">
                {note.title}
              </h3>

              <p className="text-gray-300 whitespace-pre-wrap">
                {note.content}
              </p>

              <button
                onClick={() => deleteNote(note.id)}
                className="mt-6 bg-red-500 px-5 py-2 rounded-xl font-semibold hover:bg-red-400 transition"
              >
                Delete
              </button>

            </motion.div>

          ))

        )}

      </div>

    </div>

  );
}

export default Notes;