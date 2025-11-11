import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Preferences } from "@capacitor/preferences";
import type { Note } from "../types";

const STORAGE_KEY = "notes";

export default function AddNote() {
  const [text, setText] = useState<string>("");
  const navigate = useNavigate();

  const save = async () => {
    if (!text.trim()) {
      alert("Vui lòng nhập nội dung ghi chú.");
      return;
    }

    try {
      const res = await Preferences.get({ key: STORAGE_KEY });
      const current: Note[] = res.value ? JSON.parse(res.value) : [];

      const newNote: Note = {
        id: Date.now().toString(),
        text: text.trim(),
        createdAt: new Date().toISOString(),
        done: false,
      };

      const updated = [newNote, ...current];
      await Preferences.set({
        key: STORAGE_KEY,
        value: JSON.stringify(updated),
      });

      navigate("/");
    } catch (err) {
      console.error("Lỗi khi lưu:", err);
      alert("Có lỗi khi lưu ghi chú.");
    }
  };

  return (
    <div className="page">
      <header className="header">
        <button className="back-btn" onClick={() => navigate("/")}>
          ←
        </button>
        <div className="brand-text">
          <div className="title">Thêm ghi chú</div>
        </div>
      </header>

      <main className="content">
        <textarea
          className="note-input"
          placeholder="Nhập nội dung..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
        />
        <div className="actions-row">
          <button className="save-btn" onClick={save}>
            Lưu
          </button>
        </div>
      </main>
    </div>
  );
}
