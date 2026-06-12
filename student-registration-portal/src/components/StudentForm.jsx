import { useState } from "react";
import "../styles/StudentForm.css";

function StudentForm() {
  const initialState = {
    fullName: "",
    email: "",
    phone: "",
    course: "",
    gender: "",
    agree: false,
  };

  const [formData, setFormData] = useState(initialState);
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validateForm = () => {
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.course ||
      !formData.gender
    ) {
      return "All fields are required";
    }

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
      return "Enter a valid email";
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      return "Phone number must be 10 digits";
    }

    if (!formData.agree) {
      return "Please accept terms and conditions";
    }

    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      setSuccess("");
      return;
    }

    setStudents([...students, formData]);

    setSuccess("Student Registered Successfully!");
    setError("");

    setFormData(initialState);
  };

  return (
    <div className="container">
      <h1>🎓 Student Registration Portal</h1>

      <form onSubmit={handleSubmit} className="form-box">

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={formData.course}
          onChange={handleChange}
        />

        <div className="gender">
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === "Male"}
              onChange={handleChange}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === "Female"}
              onChange={handleChange}
            />
            Female
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Other"
              checked={formData.gender === "Other"}
              onChange={handleChange}
            />
            Other
          </label>
        </div>

        <label className="checkbox">
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
          />
          Agree to Terms & Conditions
        </label>

        <button type="submit">Register</button>
      </form>

      {error && <p className="error">{error}</p>}

      {success && <p className="success">{success}</p>}

      <div className="student-list">
        <h2>Registered Students</h2>

        {students.length === 0 ? (
          <p>No students registered yet.</p>
        ) : (
          students.map((student, index) => (
            <div key={index} className="student-card">
              <h3>{student.fullName}</h3>
              <p>Email: {student.email}</p>
              <p>Phone: {student.phone}</p>
              <p>Course: {student.course}</p>
              <p>Gender: {student.gender}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default StudentForm;