import { useState } from "react";
import { Plus, StickyNote, Trash2 } from "lucide-react";
import { useNote } from "../context/NoteContext";
import { useTheme } from "../context/ThemeContext";

// Colors here must match the `color` enum in backend/models/Note.js.
const NOTE_COLORS = {
  yellow: { swatch: "bg-amber-300", light: "border-amber-200 bg-amber-50", dark: "border-amber-400/20 bg-amber-400/10" },
  green: { swatch: "bg-emerald-300", light: "border-emerald-200 bg-emerald-50", dark: "border-emerald-400/20 bg-emerald-400/10" },
  blue: { swatch: "bg-sky-300", light: "border-sky-200 bg-sky-50", dark: "border-sky-400/20 bg-sky-400/10" },
  pink: { swatch: "bg-pink-300", light: "border-pink-200 bg-pink-50", dark: "border-pink-400/20 bg-pink-400/10" },
  purple: { swatch: "bg-purple-300", light: "border-purple-200 bg-purple-50", dark: "border-purple-400/20 bg-purple-400/10" },
};
const COLOR_NAMES = Object.keys(NOTE_COLORS);

function NoteCard({ note, dark }) {
  const { updateNote, deleteNote } = useNote();
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const palette = NOTE_COLORS[note.color] || NOTE_COLORS.yellow;
  const textClass = dark ? "text-slate-100" : "text-stone-800";

  return (
    <div className={`flex min-h-44 flex-col rounded-2xl border p-4 shadow-sm transition ${dark ? palette.dark : palette.light}`}>
      <div className="flex items-start gap-2">
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          onBlur={() => title !== note.title && updateNote(note._id, { title })}
          placeholder="Title"
          className={`min-w-0 flex-1 bg-transparent font-serif text-base font-semibold outline-none placeholder:opacity-40 ${textClass}`}
        />
        <button type="button" onClick={() => deleteNote(note._id)} aria-label="Delete note" className={`rounded p-1 opacity-50 transition hover:opacity-100 ${textClass}`}>
          <Trash2 size={15} />
        </button>
      </div>

      <textarea
        value={content}
        onChange={(event) => setContent(event.target.value)}
        onBlur={() => content !== note.content && updateNote(note._id, { content })}
        placeholder="Take a note…"
        rows={4}
        className={`mt-2 flex-1 resize-none bg-transparent text-sm leading-relaxed outline-none placeholder:opacity-40 ${textClass}`}
      />

      <div className="mt-3 flex items-center gap-1.5">
        {COLOR_NAMES.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => updateNote(note._id, { color: name })}
            aria-label={`Set color ${name}`}
            className={`h-4 w-4 rounded-full ring-1 ring-black/10 transition ${NOTE_COLORS[name].swatch} ${note.color === name ? "ring-2 ring-black/40 ring-offset-1" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}

// Sticky notes grid. Each note is inline-editable (title + body commit on blur),
// recolorable, and deletable, backed by NoteContext.
export default function Notes() {
  const { notes, loading, addNote } = useNote();
  const { dark } = useTheme();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 lg:py-10">
      <div className="mb-7 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1a2332] text-white"><StickyNote size={20} /></span>
        <div>
          <h1 className={`font-serif text-3xl font-bold tracking-tight ${dark ? "text-slate-100" : "text-stone-800"}`}>Notes</h1>
          <p className={`mt-0.5 text-sm ${dark ? "text-slate-400" : "text-stone-500"}`}>Jot down quick thoughts on colorful cards.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <button
          type="button"
          onClick={() => addNote({ title: "", content: "", color: "yellow" })}
          className={`flex min-h-44 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed text-sm font-medium transition ${dark ? "border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200" : "border-stone-300 text-stone-400 hover:border-stone-400 hover:text-stone-600"}`}
        >
          <Plus size={22} />
          New note
        </button>

        {notes.map((note) => (
          <NoteCard key={note._id} note={note} dark={dark} />
        ))}
      </div>

      {!loading && notes.length === 0 && (
        <p className={`mt-6 text-center text-sm ${dark ? "text-slate-500" : "text-stone-400"}`}>No notes yet — create your first one above.</p>
      )}
    </div>
  );
}
