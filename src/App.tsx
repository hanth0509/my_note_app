import { Routes, Route } from "react-router-dom";
import NoteList from "./pages/NoteList";
import AddNote from "./pages/AddNote";

export default function App() {
  return (
    <div className="app-root">
      <Routes>
        <Route path="/" element={<NoteList />} />
        <Route path="/add" element={<AddNote />} />
      </Routes>
    </div>
  );
}
