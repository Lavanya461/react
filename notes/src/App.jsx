import { useState } from 'react';
import './App.css';

import Navbar from './components/Navbar';
import Note from './components/Note';
import AddNote from './components/AddNote';

function App() {

  const [notes, setNotes] = useState([
    "Learn React",
    "Practice useState",
    "Build Projects"
  ]);

  const addNote = (text) => {
    setNotes([...notes, text]);
  };

  return (
    <div>

      <Navbar />

      <div className="notes-grid">
        {notes.map((note, index) => (
          <Note key={index} text={note} />
        ))}
      </div>

      <AddNote onAdd={addNote} />

    </div>
  );
}

export default App;