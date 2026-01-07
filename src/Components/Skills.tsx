import { SkillsInfo } from "../Pages/Skilldata";
import LineSVG from "./LineSVG";
const Skills = () => {
  return (
    <div>
      <LineSVG/>
    <section
      id="Skills"
      className="px-[6vw] md:px-[10vw]"
    >
      <div className="text-center mb-8">
        <h2 data-aos="flip-right" className="text-3xl md:text-4xl">Skills</h2>
        <h6 className="color">My technical Skill</h6>
      </div>
      <div data-aos="zoom-out" className="grid grid-cols-1 md:grid-cols-2 gap-2 justify-items-center  ">
        {SkillsInfo.map((category) => (
          <div
            key={category.title}
            className="
              w-full
              border border-gray-300
              rounded-xl
              p-6
              shadow-lg
              hover:shadow-xl
              transition"
          >
            <h4 className="text-2xl font-semibold mb-2 text-center color">
              {category.title}
            </h4>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="
                    flex items-center justify-center gap-2
                    border-1 border-[#ac83ef]
                    rounded-full
                    py-2 
                    text-sm
                  "
                >
                  <img
                    src={skill.logo}
                    alt={skill.name}
                    className="w-5 h-5 sm:w-7 sm:h-7"
                  />
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
};
export default Skills;