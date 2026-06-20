"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const inputClass =
    "w-full bg-[#1a1a1a] border border-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-sm focus:outline-none focus:border-[#C9A84C] transition-colors duration-200 text-sm";

  const labelClass = "block text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2";

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 bg-[#C9A84C]/10 border border-[#C9A84C]/40 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-[#C9A84C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Message Received!</h3>
        <p className="text-gray-400">We&apos;ll be in touch within 24 hours to schedule your session.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelClass}>Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="John Smith"
            value={form.name}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="john@example.com"
            value={form.email}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="phone" className={labelClass}>Phone Number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={form.phone}
          onChange={handleChange}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="message" className={labelClass}>Tell Us About Your Goals</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="I want to lose 20 lbs and build muscle in 3 months..."
          value={form.message}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
        />
      </div>
      <button
        type="submit"
        className="w-full bg-[#C9A84C] hover:bg-[#E8C96A] text-black font-semibold tracking-widest uppercase py-4 rounded-sm transition-colors duration-200 text-sm"
      >
        Book My Free Consultation
      </button>
    </form>
  );
}
