import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({});

  return (
    <div className="bg-[#f8f5f0] min-h-screen py-12 px-4">

      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-red-600">
          Contact Us
        </h1>
        <p className="text-gray-600 mt-2">
          We would love to hear from you 💎
        </p>
      </div>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-xl overflow-hidden grid md:grid-cols-2">

        {/* LEFT SIDE (INFO) */}
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-700 text-white p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-4">
            Get in Touch
          </h2>

          <p className="mb-6">
            Visit our store or contact us for any jewellery inquiries.
          </p>

          <div className="space-y-3 text-sm">
            <p>📍 Kalna, West Bengal</p>
            <p>📞 +91 9000000000</p>
            <p>📧 jewellery@email.com</p>
          </div>
        </div>

        {/* RIGHT SIDE (FORM) */}
        <div className="p-8">

          <div className="space-y-4">

            {/* Name */}
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            {/* Phone */}
            <input
              type="text"
              placeholder="Phone Number"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Email Address"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            {/* Message */}
            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />

            {/* Button */}
            <button className="w-full bg-gradient-to-r from-yellow-500 to-yellow-700 text-white py-2 rounded-lg font-semibold hover:scale-105 transition">
              Send Message
            </button>
          </div>

        </div>
      </div>

      {/* EXTRA SECTION */}
      <div className="text-center mt-12">
        <h2 className="text-xl font-bold mb-2">
          Visit Our Store
        </h2>
        <p className="text-gray-600">
          Experience the beauty of our jewellery in person.
        </p>
      </div>

    </div>
  );
};

export default Contact;