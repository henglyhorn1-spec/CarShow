import { useState } from "react";
import Navbar from "../components/Navbar";
import SearchNavbar from "../components/SearchNavbar";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };
  return (
        <div>
            <div className="flex justify-center gap-20">
            <Navbar/>
            <SearchNavbar/>
            </div>
      <div className="min-h-screen bg-gray-100 px-5 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-center text-4xl font-bold text-gray-900">Contact Us</h1>
        <p className="mt-2 text-center text-gray-600">
          Questions about a repair or service? Get in touch with our garage.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {/* Contact info */}
          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Garage Details</h2>
            <ul className="space-y-3 text-gray-700">
              <li>
                <span className="font-semibold">Email:</span>{" "}
                <a href="mailto:info@mygarage.com" className="text-blue-700 hover:underline">
                  example@carshow.com
                </a>
              </li>
              <li>
                <span className="font-semibold">Phone:</span>{" "}
                <a href="" className="text-blue-700 hover:underline">
                  +885 123456789
                </a>
              </li>
              <li>
                <span className="font-semibold">Address:</span> 103 Main Street, Phnom Penh
              </li>
              <li>
                <span className="font-semibold">Hours:</span> Everyday, 8:00 am – 6:00 pm
              </li>
            </ul>
          </div>

          {/* Form */}
          <div className="rounded-xl bg-white p-6 shadow">
            {sent ? (
                <p className="text-green-700">Thanks, {form.name}! We will reply soon.</p>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-900">Send a Message</h2>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  required
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your message"
                  rows={4}
                  required
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />

                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-700 py-2.5 font-semibold text-white hover:bg-blue-800"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
            </div>
  );
}