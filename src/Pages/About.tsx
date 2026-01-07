import { useTheme } from "../Context/ThemeMode";
import profile from "../assets/about.png";
import { FaCode, FaGraduationCap } from "react-icons/fa";
import { MdWork } from "react-icons/md";
import Button from "../Components/Button";
import LineSVG from "../Components/LineSVG";
const About = () => {
  const { theme } = useTheme();
  return (
    <div>
      <LineSVG/>
     <section
      id="About"
      className="px-[6vw] md:px-[10vw]">    
      <h1 data-aos="flip-right" className="text-center text-3xl md:text-4xl ">About Me</h1>
      <h6 className="text-center color mb-6">Introduction</h6>
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="md:w-1/2 flex justify-center md:justify-start">
          <div
            className={`
              ${theme === "light" ? "bg-black":"bg-white"}
             w-48 md:h-48 sm:w-64 sm:h-90 md:w-[23rem] md:h-[33rem]`}
         data-aos="zoom-in" >
            <img
              src={profile}
              alt="Indra Kumari"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="main-title md:w-1/2 md:text-left text-center mt-8 md:mt-0 py-4">
          <div className="flex flex-col md:flex-row justify-around items-center gap-1 s:gap-0">
            <div data-aos="flip-up" className="p-4 border-2 shadow-lg rounded-lg border-gray-200 transition duration-300 transform hover:scale-110 hover:shadow-xl/20 ">
              <FaCode className="color inline md:block
 text-[25px]"/>
              <span className="text-[16px] md:text-[16px]">
            Language
              </span>
              <p className="text-[16px] md:text-[14px] leading-tight" >MERN, React, PHP, MySQL...</p>
            </div>
            <div data-aos="flip-up" className="p-4 m-2 border-2 shadow-lg rounded-lg border-gray-200 transition duration-300 transform hover:scale-110 hover:shadow-xl/20 ">
              <MdWork className="color inline md:block
 text-[25px]"/>
              <span className="text-[16px] md:text-[16px]">
             Work
              </span>
              <p className="text-[16px] md:text-[14px] leading-tight" >Builded project more than 10.</p>
            </div>
            <div data-aos="flip-up" className="p-4 border-2 rounded-lg shadow-lg border-gray-200 transition duration-300 transform hover:scale-110 hover:shadow-xl/20">
              <FaGraduationCap className="color inline md:block
 text-[25px]"/>
              <span className="text-[16px] md:text-[16px]">
             Education
              </span>
              <p className="text-[16px] md:text-[14px] leading-tight">Diploma in Software Engineer</p>
            </div>
          </div>
          <p className="text-[15px] md:text-[16px] my-4 text-justify md:text-left">
            A passionate React Developer I specialize in building responsive,
            user-friendly web applications using React.js and the MERN stack.
            With a strong foundation in software engineering and hands-on
            experience in real-world projects, I focus on clean code, seamless
            UI/UX, and performance optimization
          </p>
          <Button value={"LinkedIn"} />
        </div>
      </div>
    </section>
    </div>
  )
}

export default About
