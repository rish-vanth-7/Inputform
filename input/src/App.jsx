import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";

function PreviewCard({ name, email, message }) {
  return (
    <div className="preview-card">
      <h2>Preview</h2>
      <p><strong>Name:</strong> {name || "—"}</p>
      <p><strong>Email:</strong> {email || "—"}</p>
      <p><strong>Message:</strong> {message || "—"}</p>
    </div>
  );
}


function UserForm({ formData, onChange }) {
  return (
    <form className="flex flex-col gap-3 mb-4">
      <input
        type="text"
        name="name"
        placeholder="Enter your name"
        value={formData.name}
        onChange={onChange}
        className="border p-2 rounded"
      />
      <input
        type="email"
        name="email"
        placeholder="Enter your email"
        value={formData.email}
        onChange={onChange}
        className="border p-2 rounded"
      />
      <textarea
        name="message"
        placeholder="Enter a message"
        value={formData.message}
        onChange={onChange}
        className="border p-2 rounded"
      ></textarea>
    </form>
  );
}

export default function App() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header title="User Input Form with Live Preview" />
      <main className="flex-grow p-6 max-w-xl mx-auto">
        <UserForm formData={formData} onChange={handleChange} />
        <PreviewCard {...formData} />
      </main>
      <Footer text="© 2025 Live Preview Form. All rights reserved." />
    </div>
  );
}
