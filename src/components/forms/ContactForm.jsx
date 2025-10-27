"use client";

import { useState } from "react";
import { Button } from "../ui/Button";
import { FaCheckCircle, FaSpinner } from "react-icons/fa";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle, loading, success
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name) tempErrors.name = "Name is required.";
    if (!formData.email) {
      tempErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid.";
    }
    if (!formData.message) tempErrors.message = "Message is required.";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    
    setStatus("loading");
    
    // Mock API submission
    setTimeout(() => {
      console.log("Mock Contact Submission:", formData);
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
      setErrors({});
    }, 1000);
  };

  if (status === "success") {
    return (
      <div className="text-center p-8 bg-gray-50 dark:bg-gray-900/50 rounded-2xl shadow-soft">
        <FaCheckCircle className="h-12 w-12 text-green-500 mx-auto" />
        <h3 className="mt-4 text-2xl font-bold">Message Sent!</h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Thank you, {formData.name}. We will be in touch shortly.
        </p>
        <Button onClick={() => setStatus("idle")} className="mt-6">
          Send Another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium">
          Full Name
        </label>
        <input
          type="text"
          name="name"
          id="contact-name"
          value={formData.name}
          onChange={handleChange}
          required
          className="mt-1 block w-full form-input"
          aria-invalid={!!errors.name}
          aria-describedby="contact-name-error"
        />
        {errors.name && <p id="contact-name-error" className="mt-1 text-sm text-red-500">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium">
          Email
        </label>
        <input
          type="email"
          name="email"
          id="contact-email"
          value={formData.email}
          onChange={handleChange}
          required
          className="mt-1 block w-full form-input"
          aria-invalid={!!errors.email}
          aria-describedby="contact-email-error"
        />
        {errors.email && <p id="contact-email-error" className="mt-1 text-sm text-red-500">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="contact-phone" className="block text-sm font-medium">
          Phone Number (Optional)
        </label>
        <input
          type="tel"
          name="phone"
          id="contact-phone"
          value={formData.phone}
          onChange={handleChange}
          className="mt-1 block w-full form-input"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          required
          className="mt-1 block w-full form-textarea"
          aria-invalid={!!errors.message}
          aria-describedby="contact-message-error"
        ></textarea>
        {errors.message && <p id="contact-message-error" className="mt-1 text-sm text-red-500">{errors.message}</p>}
      </div>
      <div>
        <Button
          type="submit"
          disabled={status === "loading"}
          className="w-full"
          size="lg"
        >
          {status === "loading" ? (
            <FaSpinner className="animate-spin h-5 w-5" />
          ) : (
            "Send Message"
          )}
        </Button>
      </div>
    </form>
  );
}