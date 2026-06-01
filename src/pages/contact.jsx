  import React, { useState } from "react";

  const Contact = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (event) => {
      event.preventDefault();
    
      console.log({ name, email, subject, message });
    };

    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10 pt-24">
        <div className="max-w-5xl w-full bg-white shadow-2xl rounded-3xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="bg-linear-to-br from-sky-600 to-indigo-600 text-white p-10 sm:p-12">
              <div className="mb-8 text-center md:text-left">
                <h1 className="text-4xl font-bold tracking-tight">Contact Us</h1>
                <p className="mt-4 text-slate-200 leading-relaxed">
                  Have a question about products, orders, or partnerships? Send us a message and our team will reply shortly.
                </p>
              </div>
              <div className="space-y-6 text-sm text-slate-100">
                <div>
                  <h2 className="font-semibold">Email</h2>
                  <p>support@commerce-store.com</p>
                </div>
                <div>
                  <h2 className="font-semibold">Phone</h2>
                  <p>03366199977</p>
                </div>
                <div>
                  <h2 className="font-semibold">Address</h2>
                  <p>123 Commerce St, Business City, CA 94016</p>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-12">
              <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 block w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 block w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="How can we help?"
                    className="mt-2 block w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows="5"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us more about your request"
                    className="mt-2 block w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-slate-900 px-5 py-3 text-white text-sm font-semibold transition hover:bg-slate-800"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  };

  export default Contact;
