import About from "../components/About"
import Projects from "./Projects"
import Contact from "../components/Contact"
import BubbleName from "../components/BubbleName"
import profile from "../assets/buat ultah.jpg"

function Home() {
  return (
    <>
      {/* HERO */}
      <section
        id="home"
        className="min-h-[70vh] md:min-h-[75vh] flex items-center justify-center"
      >
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center px-6">

          {/* FOTO */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <img
                src={profile}
                alt="Ranumadz"
                className="w-64 h-64 object-cover rounded-full border-4 border-slate-700"
              />
              <div className="absolute inset-0 rounded-full bg-white/10 blur-2xl -z-10"></div>
            </div>
          </div>

          {/* TEXT */}
          <div className="text-right">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
              Hi, I'm <BubbleName text="Nusirwan Eka Putra" /> 
            </h1>

            <p className="text-slate-400 text-base md:text-lg max-w-xl ml-auto">
              Frontend Developer focused on building modern, responsive,
              and professional web interfaces.
            </p>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <About />
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <Projects />
      </section>

      {/* CONTACT */}
      <section id="contact">
        <Contact />
      </section>
    </>
  )
}

export default Home