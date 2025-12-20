import { useState } from "react";

export default function NotesForm() {
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted"); // you can save the note here
    setTitle('')
    setNote('')
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto p-4 flex flex-col gap-4 bg-gray-100 rounded-xl shadow"
    >
      <input
        type="text"
        placeholder="Notes Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-3 border rounded-lg outline-none focus:ring focus:ring-blue-300"
      />

      <textarea
        placeholder="Write Notes..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="w-full p-3 border rounded-lg h-32 outline-none focus:ring focus:ring-blue-300"
      ></textarea>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
      >
        Add Notes
      </button>
    </form>
  );
}
