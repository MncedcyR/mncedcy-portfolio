import Header from './sections/Header.tsx'
import Hero from "./sections/Hero.tsx";
import Resume from "./sections/Resume.tsx";
import Projects from "./components/Projects.tsx";
import Contact from "./sections/Contact.tsx";

function App() {


  return (
      <main >
        <Header />
        <Hero />
        <Resume />
          <Projects/>
          <Contact/>
    </main>
  )
}

export default App
