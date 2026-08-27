import { createContext, useContext, useEffect, useState } from "react";
import API from "../api/noteApi";

const NoteContext = createContext(null);

// Notes state, mirroring TaskContext. Mounted inside AppLayout (the authenticated
// subtree) so it only fetches once a user is signed in — never on /login.
export function NoteProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const fetchNotes = async () => {
      try {
        const res = await API.get("/");
        if (active) setNotes(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchNotes();

    return () => {
      active = false;
    };
  }, []);

  const addNote = async (fields = {}) => {
    try {
      const res = await API.post("/", fields);
      setNotes((current) => [res.data, ...current]);
      return res.data;
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  // Optimistic: apply locally, reconcile with the server response, revert on failure.
  const updateNote = async (id, fields) => {
    const previousNotes = notes;

    setNotes((current) =>
      current.map((note) => (note._id === id ? { ...note, ...fields } : note)),
    );

    try {
      const res = await API.patch(`/${id}`, fields);
      setNotes((current) =>
        current.map((note) => (note._id === id ? res.data : note)),
      );
      return true;
    } catch (error) {
      console.error(error);
      setNotes(previousNotes);
      return false;
    }
  };

  const deleteNote = async (id) => {
    const previousNotes = notes;

    setNotes((current) => current.filter((note) => note._id !== id));

    try {
      await API.delete(`/${id}`);
    } catch (error) {
      console.error(error);
      setNotes(previousNotes);
    }
  };

  const value = { notes, loading, addNote, updateNote, deleteNote };

  return <NoteContext.Provider value={value}>{children}</NoteContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useNote() {
  const context = useContext(NoteContext);

  if (!context) {
    throw new Error("useNote must be used inside a NoteProvider");
  }

  return context;
}

export default NoteContext;
