import { FaEnvelope } from "react-icons/fa";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import LineSVG from "./LineSVG";
import Button from "../Components/Button.tsx";
const Footer = () => {
  const menuItems = [
    { id: "Home", label: "Home" },
    { id: "About", label: "About" },
    { id: "Skills", label: "Skills" },
    // { id: "Project", label: "Project" },
    { id: "Contact", label: "Contact" },
  ];
  const handleMenuItemClick = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div>
      <LineSVG />
      <footer className="inset-shadow-sm px-[6vw] md:px-[10vw] inset-shadow-purple-300/50  md:text-left text-center  rounded-2xl">
          <div className="grid md:grid-cols-3 py-4 ">
            <div className="md:py-5 md:px-4">
              <h2 data-aos="flip-right" className="font-bold  md:text-[28px] text-[18px]">
                Indra Kumari
              </h2>
              <p className="md:text-[15px] font-bold text-[14px] color">
                Software Engineer
              </p>
              <span className="md:text-[15px] text-[14px]">
                A passionate React Developer I specialize in building
                responsive, user-friendly web applications using React.js and
                the MERN stack.
              </span>
              <div className="">
                <div className="flex md:flex-row mt-3 gap-6 md:ml-0 ml-[30%] mb-3">
                  <a
                    href="https://github.com/Indra-Kumari"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub className="color text-[20px]" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/indrakumari/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaLinkedin className="color text-[20px]" />
                  </a>
                  <a
                    href="https://mail.google.com/mail/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaEnvelope className="color text-[20px]" />
                  </a>
                </div>
              </div>
            </div>
            <div className="md:py-5 md:px-12">
              <ul>
                <span className="color font-bold block">Links</span>
                {menuItems.map((i) => (
                  <li
                    className="cursor-pointer  hover:text-[#ac83ef] pb-1 text-[14px] inline md:block ml-3 md:ml-0"
                    key={i.id}
                  >
                    <button onClick={() => handleMenuItemClick(i.id)}>
                      {i.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:py-5 md:px-4">
              <p className="color md:mb-3 sm:mb-2 font-bold ">Send your mail:</p>
              <input
                type="email"
                placeholder="Email"
                className="w-full border mb-3 border-gray-300 rounded-md px-4 py-2 text-sm
              focus:outline-none focus:ring-2 focus:ring-[#ac83ef]"
              />
          <Button value={"Send me"} />
            </div>
          </div>
          <div className="rounded-2xl w-70 mx-auto pb-4">
            <p className="text-[12px] md:text-[14px]">
              <span className="text-[14px]">© </span>
              2025 Indra Kumari. All rights reserved.
            </p>
          </div>
      </footer>
    </div>
  );
};
export default Footer;
