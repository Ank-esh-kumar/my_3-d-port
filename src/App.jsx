import BrandCarousel from "./components/BrandCarousel"
import Certificates from "./components/Certificates"
import Blog from "./components/Blog"
import Career from "./components/Career"
import Header from "./components/Header"
import Hero from "./components/Hero"
import ProfilePic from "./components/ProfilePic"
import Projects from "./components/Projects"
import Skills from "./components/Skills"
import Videos from "./components/Videos"
import Contact from "./sections/contact"
import Footer from "./components/Footer"

export default function App() {
  return (
    <main className="relative flex flex-col gap-0 w-full overflow-hidden">
      
      <img className="absolute top-0 right-0 opacity-60 -z-10 pointer-events-none" src="/gradient.png" alt="Gradient Background" />
      <div className="h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#e99b63] -rotate-[-30deg] -z-10 pointer-events-none"></div>

      <Header />
      <ProfilePic/>
      <Hero />
      <Skills />
      <Projects />
      <Blog />
      <Career />
      <BrandCarousel />
      <Certificates />
      <Videos />
      <Contact />
      <Footer />
    </main>
  )
}