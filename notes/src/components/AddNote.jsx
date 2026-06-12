import { useState } from 'react';

const AddNote = (props) => {

  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input.trim() === '') return;

    props.onAdd(input);
    setInput('');
  };

  return (
    <div className="add-note">

      <input
        type="text"
        placeholder="Enter note..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleAdd}>
        Add Note
      </button>

    </div>
  );
};

export default AddNote;