import { Routes, Route } from 'react-router-dom';
import Home from '../Pages/Home';
import About from '../Pages/About';
import Skills from '../Components/Skills';
import Work from '../Pages/Work';
import Contact from '../Pages/Contact';
import Education from '../Pages/Education';
const Routing = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/About' element={<About />} />
        <Route path='/Skills' element={<Skills />} />
        <Route path='/Work' element={<Work />} />
        <Route path= '/Education' element={<Education/>}/>
        <Route path='/Contact' element={<Contact />} />
      </Routes>
    </div>
  )
}

export default Routing
