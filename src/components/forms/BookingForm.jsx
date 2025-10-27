"use client";

import { useState } from "react";
import { Button } from "../ui/Button";
import { FaCheckCircle, FaSpinner } from "react-icons/fa";

export default function BookingForm({ services }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: services[0]?.id || "",
    date: "",
    time: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name) tempErrors.name = "Name is required.";
    if (!formData.email) {
      tempErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid.";
    }
    if (!formData.phone) tempErrors.phone = "Phone is required.";
    if (!formData.date) tempErrors.date = "Date is required.";
    if (!formData.time) tempErrors.time = "Time is required.";
    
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
      console.log("Mock Booking Submission:", formData);
      setStatus("success");
      // Reset form
      setFormData({
        name: "", email: "", phone: "", service: services[0]?.id || "",
        date: "", time: "", message: "",
      });
      setErrors({});
    }, 1500);
  };

  if (status === "success") {
    return (
      <div className="text-center p-8 bg-gray-50 dark:bg-gray-900/50 rounded-2xl shadow-soft">
        <FaCheckCircle className="h-12 w-12 text-green-500 mx-auto" />
        <h3 className="mt-4 text-2xl font-bold">Booking Request Sent!</h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Thank you, {formData.name}. We will contact you shortly at {formData.email} to
          confirm your consultation.
        </p>
        <Button onClick={() => setStatus("idle")} className="mt-6">
          Book Another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="mt-1 block w-full form-input"
            aria-invalid={!!errors.name}
            aria-describedby="name-error"
          />
          {errors.name && <p id="name-error" className="mt-1 text-sm text-red-500">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="mt-1 block w-full form-input"
            aria-invalid={!!errors.email}
            aria-describedby="email-error"
          />
          {errors.email && <p id="email-error" className="mt-1 text-sm text-red-500">{errors.email}</p>}
        </div>
      </div>
      
      <div>
        <label htmlFor="phone" className="block text-sm font-medium">
          Phone Number
        </label>
        <input
          type="tel"
          name="phone"
          id="phone"
          value={formData.phone}
          onChange={handleChange}
          required
          className="mt-1 block w-full form-input"
          aria-invalid={!!errors.phone}
          aria-describedby="phone-error"
        />
        {errors.phone && <p id="phone-error" className="mt-1 text-sm text-red-500">{errors.phone}</p>}
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-medium">
          Service
        </label>
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="mt-1 block w-full form-select"
        >
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.title} ({service.priceRange})
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="date" className="block text-sm font-medium">
            Preferred Date
          </label>
          <input
            type="date"
            name="date"
            id="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="mt-1 block w-full form-input"
            aria-invalid={!!errors.date}
            aria-describedby="date-error"
            min={new Date().toISOString().split("T")[0]} // Set min date to today
          />
          {errors.date && <p id="date-error" className="mt-1 text-sm text-red-500">{errors.date}</p>}
        </div>
        <div>
          <label htmlFor="time" className="block text-sm font-medium">
            Preferred Time
          </label>
          <input
            type="time"
            name="time"
            id="time"
            value={formData.time}
            onChange={handleChange}
            required
            className="mt-1 block w-full form-input"
            aria-invalid={!!errors.time}
            aria-describedby="time-error"
          />
          {errors.time && <p id="time-error" className="mt-1 text-sm text-red-500">{errors.time}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium">
          Message (Optional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          className="mt-1 block w-full form-textarea"
        ></textarea>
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
            "Request Consultation"
          )}
        </Button>
      </div>
    </form>
  );
}