import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Preferences } from "@capacitor/preferences";
import type { Note } from "../types";

const STORAGE_KEY = "notes";

export default function NoteList() {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await Preferences.get({ key: STORAGE_KEY });
        if (res.value) {
          const parsed: Note[] = JSON.parse(res.value);
          setNotes(parsed);
        } else {
          setNotes([]);
        }
      } catch (err) {
        console.error("Failed to load notes:", err);
      }
    };
    load();
  }, []);

  const saveNotes = async (newNotes: Note[]) => {
    setNotes(newNotes);
    await Preferences.set({
      key: STORAGE_KEY,
      value: JSON.stringify(newNotes),
    });
  };

  const removeNote = async (id: string) => {
    const updated = notes.filter((n) => n.id !== id);
    await saveNotes(updated);
  };

  const toggleDone = async (id: string) => {
    const updated = notes.map((n) =>
      n.id === id ? { ...n, done: !n.done } : n
    );
    await saveNotes(updated);
  };

  return (
    <div className="page">
      <header className="header">
        <div className="brand-text">
          <div className="title">My Notes</div>
        </div>
        <Link to="/add" className="add-btn" aria-label="Thêm">
          ＋
        </Link>
      </header>

      <main className="content">
        {notes.length === 0 ? (
          <div className="empty">Không có ghi chú. Nhấn + để thêm.</div>
        ) : (
          <ul className="note-list">
            {notes.map((note) => (
              <li key={note.id} className="note-item">
                <div className="note-body">
                  <div className={`note-text ${note.done ? "done" : ""}`}>
                    {note.text}
                  </div>
                </div>
                <div className="note-actions">
                  <button
                    className="toggle-btn"
                    onClick={() => toggleDone(note.id)}
                    title="Gạch ngang"
                  >
                    ✓
                  </button>
                  <button
                    className="del-btn"
                    onClick={() => removeNote(note.id)}
                    title="Xoá"
                  >
                    🗑
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
