import { FormEvent, useState } from "react";

const EMAIL = "saanjhwellness@gmail.com";
const TOPICS = [
  "Individual therapy",
  "Group session or event",
  "Workplace wellbeing",
  "Joining the collective",
  "Joining the mentorship",
  "Something else",
];

const fieldClass =
  "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-mango";

/**
 * Writes the visitor's message into an email in their own email app. What
 * people share here is private, so this website does not store any of it.
 */
function EnquiryForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const subject = `${topic} - enquiry from ${name.trim()}`;
    const body = `${message.trim()}\n\n${name.trim()}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="font-sans-black text-2xl tracking-tighter text-sunset opacity-90 2xl:text-3xl">
        Write To Us Or Book A Session
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1">
          <span>Your name</span>
          <input
            className={fieldClass}
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            maxLength={80}
            required
          />
        </label>
        <label className="space-y-1">
          <span>What is it about?</span>
          <select
            className={fieldClass}
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          >
            {TOPICS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block space-y-1">
        <span>Message</span>
        <textarea
          className={fieldClass}
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          maxLength={1500}
          required
        />
      </label>
      <button
        type="submit"
        className="rounded-full bg-mango px-8 py-2 font-medium shadow-md"
      >
        Continue in your email app
      </button>
      <p className="text-sm text-gray-600" role="status">
        {opened
          ? `Your email app should now be open with your message. Press send there. If nothing opened, please write to ${EMAIL}.`
          : "Your message goes straight to our inbox. This website does not store it."}
      </p>
    </form>
  );
}

export default EnquiryForm;
