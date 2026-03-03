"use client";

import { useState } from "react";

const services = [
  "General Check-up & Cleaning",
  "Orthodontics Consultation",
  "Teeth Whitening",
  "Dental Implants Consultation",
  "Pediatric Dentistry",
  "Preventive Care",
  "Emergency / Pain Relief",
  "Other",
];

const timeSlots = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set());
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [firstVisit, setFirstVisit] = useState("");
  const [notes, setNotes] = useState("");
  const [reminders, setReminders] = useState<Set<string>>(new Set());

  function toggleService(service: string) {
    setSelectedServices((prev) => {
      const next = new Set(prev);
      if (next.has(service)) {
        next.delete(service);
      } else {
        next.add(service);
      }
      return next;
    });
  }

  function toggleReminder(reminder: string) {
    setReminders((prev) => {
      const next = new Set(prev);
      if (next.has(reminder)) {
        next.delete(reminder);
      } else {
        next.add(reminder);
      }
      return next;
    });
  }

  function handleConfirmBooking() {
    const servicesList = Array.from(selectedServices).join(", ");
    const lines = [
      "Hello, I would like to book an appointment.",
      "",
      `*Services:* ${servicesList || "Not specified"}`,
      `*Date:* ${selectedDate || "Not specified"}`,
      `*Time:* ${selectedTime || "Not specified"}`,
      "",
      `*Name:* ${firstName} ${lastName}`.trim(),
      `*Phone:* ${phone || "Not provided"}`,
      email ? `*Email:* ${email}` : "",
      `*First Visit:* ${firstVisit === "yes" ? "Yes, new patient" : firstVisit === "no" ? "No, returning patient" : "Not specified"}`,
      notes ? `*Notes:* ${notes}` : "",
      reminders.size > 0 ? `*Reminder Preference:* ${Array.from(reminders).join(", ")}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/2348099238888?text=${encodeURIComponent(lines)}`;
    window.open(url, "_blank");
  }

  return (
    <>
      <section className="pt-32 pb-20 px-6">
        <div className="mx-auto max-w-3xl">
          <p className="section-label mb-6">Book Appointment</p>
          <h1 className="heading-display text-4xl md:text-5xl mb-4">
            Schedule Your Visit
          </h1>
          <p className="text-neutral-600 mb-10">
            Book your appointment in 3 easy steps. We&apos;ll confirm via WhatsApp or SMS.
          </p>

          {/* Progress Steps */}
          <div className="flex items-center gap-2 mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                    step >= s
                      ? "bg-primary text-white"
                      : "bg-neutral-200 text-neutral-400"
                  }`}
                >
                  {s}
                </div>
                <span
                  className={`text-sm hidden sm:inline ${
                    step >= s ? "text-foreground" : "text-neutral-400"
                  }`}
                >
                  {s === 1 ? "Service" : s === 2 ? "Date & Time" : "Your Details"}
                </span>
                {s < 3 && (
                  <div
                    className={`w-12 h-0.5 ${
                      step > s ? "bg-primary" : "bg-neutral-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Service Selection */}
          {step === 1 && (
            <div>
              <h2 className="font-semibold text-lg mb-2">What do you need help with?</h2>
              <p className="text-neutral-500 text-sm mb-6">
                Select the service(s) you&apos;re interested in. You can pick more than one.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {services.map((service) => {
                  const isSelected = selectedServices.has(service);
                  return (
                    <button
                      key={service}
                      onClick={() => toggleService(service)}
                      className={`text-left rounded-xl p-4 transition-all text-sm border flex items-center gap-3 ${
                        isSelected
                          ? "border-primary bg-primary/10 text-primary font-medium"
                          : "border-neutral-200 hover:border-primary hover:bg-accent/20"
                      }`}
                    >
                      <span
                        className={`flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center text-xs ${
                          isSelected
                            ? "bg-primary border-primary text-white"
                            : "border-neutral-300"
                        }`}
                      >
                        {isSelected && "\u2713"}
                      </span>
                      {service}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setStep(2)}
                className="btn-primary"
              >
                Continue <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <div>
              <h2 className="font-semibold text-lg mb-2">Choose your preferred date & time</h2>
              <p className="text-neutral-500 text-sm mb-6">
                Select a date and available time slot. We&apos;ll confirm availability.
              </p>

              <label className="block mb-2 text-sm font-medium">Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full border border-neutral-200 rounded-xl p-3 text-sm bg-white mb-6"
              />

              <label className="block mb-2 text-sm font-medium">Time Slot</label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-8">
                {timeSlots.map((slot) => {
                  const isSelected = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      onClick={() => setSelectedTime(slot)}
                      className={`rounded-lg py-2 text-sm transition-all border ${
                        isSelected
                          ? "border-primary bg-primary/10 text-primary font-medium"
                          : "border-neutral-200 hover:border-primary hover:bg-accent/20"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="btn-outline"
                >
                  &larr; Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="btn-primary"
                >
                  Continue <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Patient Details */}
          {step === 3 && (
            <div>
              <h2 className="font-semibold text-lg mb-2">Your Details</h2>
              <p className="text-neutral-500 text-sm mb-6">
                We&apos;ll use this to confirm your appointment via WhatsApp or SMS.
              </p>

              <div className="space-y-4 mb-8">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-sm font-medium">First Name</label>
                    <input
                      type="text"
                      placeholder="Adaeze"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full border border-neutral-200 rounded-xl p-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-sm font-medium">Last Name</label>
                    <input
                      type="text"
                      placeholder="Okafor"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full border border-neutral-200 rounded-xl p-3 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-1 text-sm font-medium">Phone Number (WhatsApp preferred)</label>
                  <input
                    type="tel"
                    placeholder="+234 801 234 5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border border-neutral-200 rounded-xl p-3 text-sm"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm font-medium">Email (optional)</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-neutral-200 rounded-xl p-3 text-sm"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm font-medium">Is this your first visit?</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="radio"
                        name="firstVisit"
                        value="yes"
                        checked={firstVisit === "yes"}
                        onChange={(e) => setFirstVisit(e.target.value)}
                        className="accent-primary"
                      />
                      Yes, I&apos;m a new patient
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="radio"
                        name="firstVisit"
                        value="no"
                        checked={firstVisit === "no"}
                        onChange={(e) => setFirstVisit(e.target.value)}
                        className="accent-primary"
                      />
                      No, I&apos;ve been here before
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block mb-1 text-sm font-medium">
                    Any concerns or notes? (optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="E.g., I have dental anxiety, I need wheelchair access, etc."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full border border-neutral-200 rounded-xl p-3 text-sm resize-none"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm font-medium">
                    How would you like to be reminded?
                  </label>
                  <div className="flex gap-4">
                    {["WhatsApp", "SMS", "Email"].map((r) => (
                      <label key={r} className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={reminders.has(r)}
                          onChange={() => toggleReminder(r)}
                          className="accent-primary"
                        />
                        {r}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(2)}
                  className="btn-outline"
                >
                  &larr; Back
                </button>
                <button
                  onClick={handleConfirmBooking}
                  className="btn-primary"
                >
                  Confirm Booking <span aria-hidden="true">&rarr;</span>
                </button>
              </div>

              <p className="text-neutral-400 text-xs mt-6">
                By booking, you agree to our privacy policy. We&apos;ll only use your
                information to manage your appointment.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
