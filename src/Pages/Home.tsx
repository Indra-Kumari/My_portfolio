import profile from "../assets/profile.png";
import { useTheme } from "../Context/ThemeMode";
import Button from "../Components/Button";
const Home = () => {
  const { theme } = useTheme();
  return (
    <section
      id="Home"
      className="px-[6vw] md:px-[10vw]">
      <div className="flex flex-col-reverse md:flex-row justify-between items-center pt-10">
        <div className="main-title md:w-1/2 md:text-left text-center mt-8 md:mt-0">
          <span className="text-2xl sm:text-2xl md:text-[20px] leading-tight">
            Hello, I'm
          </span>
          <h1 data-aos="flip-right" className="md:text-4xl font-bold text-2xl leading-tight">
            Indra Kumari
          </h1>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-3 leading-tight">
            <h5 className="font-bold bg-gradient-to-r from-[#7844cd] to-[#f59f89] bg-clip-text text-transparent">
              I'm a React Developer
            </h5>
          </h3>
          <p className="sm:text-[18px] md:text-[16px] text-justify mb-4">
            A passionate React Developer I specialize in building responsive,
            user-friendly web applications using React.js and the MERN stack.
            With a strong foundation in software engineering and hands-on
            experience in real-world projects, I focus on clean code, seamless
            UI/UX, and performance optimization
          </p>
          <Button value={"Resume"} />
        </div>
        <div className="md:w-1/2 flex justify-center md:justify-end">
          {/* <div className="relative flex justify-center items-center"> */}
          {/* <img
      src={profilebg}
      alt="Profile background"
      className="
        absolute
        w-64 h-64
        sm:w-80 sm:h-80
        md:w-[48rem] md:h-[30rem]
        z-0
      "
    /> */}
          <div
            className={`
        ${theme === "light" ? "bg-black" : "bg-white"}
        relative z-10
        w-44 h-44
        sm:w-56 sm:h-56
        md:w-[22rem] md:h-[22rem]
        rounded-full
        overflow-hidden
      `}
       data-aos="fade-up"
          >
            <img
              src={profile}
              alt="Indra Kumari"
              className="w-full h-full object-cover"
            />
          </div>

          {/* </div> */}
        </div>
      </div>
    </section>
  );
};
export default Home;