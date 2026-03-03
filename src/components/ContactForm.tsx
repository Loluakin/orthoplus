"use client";

import { useState } from "react";

export function ContactForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Enquiry");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSendMessage(e: React.FormEvent) {
    e.preventDefault();

    const text = [
      `*New Message from Website*`,
      "",
      `*Name:* ${firstName} ${lastName}`,
      `*Phone:* ${phone || "Not provided"}`,
      `*Email:* ${email}`,
      `*Subject:* ${subject}`,
      "",
      `*Message:*`,
      message,
    ].join("\n");

    const whatsappUrl = `https://wa.me/2348099238888?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");

    setSent(true);
    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setSubject("General Enquiry");
    setMessage("");
  }

  return (
    <div>
      <h2 className="font-semibold text-xl mb-8">Send Us a Message</h2>

      {sent && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">
          Your message has been opened in WhatsApp. Please click send to complete.
        </div>
      )}

      <form onSubmit={handleSendMessage} className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 text-sm font-medium">First Name</label>
            <input
              type="text"
              placeholder="Your first name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full border border-neutral-200 rounded-xl p-3 text-sm"
              required
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium">Last Name</label>
            <input
              type="text"
              placeholder="Your last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full border border-neutral-200 rounded-xl p-3 text-sm"
              required
            />
          </div>
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Phone Number</label>
          <input
            type="tel"
            placeholder="+234 801 234 5678"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-neutral-200 rounded-xl p-3 text-sm"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-neutral-200 rounded-xl p-3 text-sm"
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Subject</label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full border border-neutral-200 rounded-xl p-3 text-sm bg-white"
          >
            <option>General Enquiry</option>
            <option>Appointment Question</option>
            <option>Pricing &amp; Payment Plans</option>
            <option>Insurance Query</option>
            <option>Feedback / Complaint</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Message</label>
          <textarea
            rows={4}
            placeholder="How can we help you?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border border-neutral-200 rounded-xl p-3 text-sm resize-none"
            required
          />
        </div>

        <button type="submit" className="btn-primary">
          Send Message <span aria-hidden="true">&rarr;</span>
        </button>
      </form>
    </div>
  );
}
