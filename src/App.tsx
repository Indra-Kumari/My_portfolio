import Header from './Components/Header'
import Home from './Pages/Home'
import About from './Pages/About'
import Skills from './Components/Skills'
import Work from './Pages/Work'
import Contact from './Pages/Contact'
import Footer from './Components/Footer'
import { useTheme } from './Context/ThemeMode'
import './App.css'
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Education from './Pages/Education'

function App() {
   useEffect(() => {
    AOS.init({
      duration: 1000,  
      easing: "ease-in-out",
      once: false,        
      offset: 100,  
    });
  }, []);

  const {theme} = useTheme();
  return (
 <div className={`${theme === 'light'?'bg-white text-black' : 'bg-black text-white'}`}>
   <div className='pt-20'>
    <Header />
    <Home />
    <About />
    <Skills/>
    <Work/>
    <Education/>
    <Contact/>
    <Footer/>
   </div>
 </div>
  )
}

export default App
