import React, { useState } from "react";
import axios from "axios";

const LeadForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.company ||
      !formData.phone
    ) {
      setMessage("All fields are required");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/leads", formData);
      setMessage(res.data.message);
      setFormData({ name: "", email: "", company: "", phone: "" });
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setMessage("Failed to submit lead");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#e6f0ff",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "400px",
          padding: "25px",
          backgroundColor: "#fff",
          display: "flex",
          flexDirection: "column",
          borderRadius: "12px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Lead Capture Form
        </h2>
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <label style={{ fontWeight: "bold", marginBottom: "5px" }}>
            Name <span style={{ color: "red" }}>*</span>
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "14px",
            }}
          />

          {/* Email */}
          <label style={{ fontWeight: "bold", marginBottom: "5px" }}>
            Email <span style={{ color: "red" }}>*</span>
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "14px",
            }}
          />

          {/* Company */}
          <label style={{ fontWeight: "bold", marginBottom: "5px" }}>
            Company <span style={{ color: "red" }}>*</span>
          </label>
          <input
            type="text"
            name="company"
            placeholder="Enter company name"
            value={formData.company}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "14px",
            }}
          />

          {/* Phone */}
          <label style={{ fontWeight: "bold", marginBottom: "5px" }}>
            Phone <span style={{ color: "red" }}>*</span>
          </label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "20px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "14px",
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Submit
          </button>
        </form>

        {/* Message */}
        {message && (
          <p
            style={{ marginTop: "15px", textAlign: "center", color: "#007bff" }}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default LeadForm;
