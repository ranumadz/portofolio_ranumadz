function Contact() {
  return (
    <section
      id="contact"
      className="max-w-4xl mx-auto py-24 text-center"
    >
      <h2 className="text-3xl font-bold mb-4">Contact</h2>

      <p className="text-slate-400 mb-8">
        Interested in working together or have a question?
        Feel free to reach out.
      </p>

      <a
        href="mailto:your-email@gmail.com"
        className="inline-block bg-white text-black px-8 py-3 rounded-full font-medium hover:scale-105 transition"
      >
        Email Me
      </a>
    </section>
  )
}

export default Contact