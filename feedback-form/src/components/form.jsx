import { useState } from "react";
import "../styles/form.css";

function Form() {
  const [formData, setFormData] = useState({
    name: "",
    feedback: "",
  });

  const [feedbackList, setFeedbackList] = useState([]);

  // Handle input change (Controlled Inputs)
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.feedback) return;

    setFeedbackList([...feedbackList, formData]);

    setFormData({ name: "", feedback: "" });
  };

  return (
    <div className="container">
      <h1>💬 Feedback Form</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="form-box">
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <textarea
          name="feedback"
          placeholder="Write your feedback..."
          value={formData.feedback}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit Feedback</button>
      </form>

      {/* FEEDBACK LIST */}
      <div className="feedback-section">
        {feedbackList.length === 0 ? (
          <p className="empty">No feedback yet 🚀</p>
        ) : (
          feedbackList.map((item, index) => (
            <div key={index} className="card">
              <h3>{item.name}</h3>
              <p>{item.feedback}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Form;