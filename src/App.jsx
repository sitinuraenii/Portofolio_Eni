import { useState } from 'react'
import './App.css'
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Project from "./components/Project";
import Achieve from "./components/Achieve";
import Contact from "./components/Contact";
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Experience />
        <Project />
        <Achieve />
        <Contact />
      </main>
    </>
  )
}

export default App
