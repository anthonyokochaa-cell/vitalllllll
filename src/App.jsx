export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 px-4">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-green-700 mb-4">
          Vital Verse Ventures
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl">
          We provide healthcare solutions and global staffing — from placing top surgeons to building out complete dental and medical practices. Our expertise covers recruitment, strategy, and full practice setup.
        </p>
      </header>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <a
          href="https://calendly.com/vitalverseventures"
          target="_blank"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
        >
          Book a Meeting
        </a>
        <a href="#contact" className="bg-white border border-green-600 text-green-600 px-6 py-3 rounded-lg hover:bg-green-50 transition">
          Contact Us
        </a>
      </div>

      <form
        id="contact"
        action="https://formsubmit.co/tonyokochaa@gmail.com"
        method="POST"
        className="w-full max-w-md bg-white p-6 rounded-lg shadow-md"
      >
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_next" value="https://vitalverseventures.com/thank-you" />

        <label className="block mb-2 font-semibold">Name</label>
        <input
          type="text"
          name="name"
          required
          className="w-full p-2 mb-4 border rounded"
        />

        <label className="block mb-2 font-semibold">Email</label>
        <input
          type="email"
          name="email"
          required
          className="w-full p-2 mb-4 border rounded"
        />

        <label className="block mb-2 font-semibold">Message</label>
        <textarea
          name="message"
          rows="4"
          required
          className="w-full p-2 mb-4 border rounded"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}