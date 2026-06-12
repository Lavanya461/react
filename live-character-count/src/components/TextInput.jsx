function TextInput({ text, setText }) {
  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <textarea
      className="textarea"
      placeholder="Start typing here..."
      value={text}
      onChange={handleChange}
    />
  );
}

export default TextInput;