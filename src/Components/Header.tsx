import { useState, useEffect } from "react";
import { useTheme } from "../Context/ThemeMode";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Button from "../Components/Button.tsx";
import { FaCode } from "react-icons/fa6";
import { AiOutlineHome } from "react-icons/ai";
import logo from "../assets/logo.png";
import {
  MdLightMode,
  MdDarkMode,
  MdOutlineWorkOutline,
  MdMailOutline,
  MdPersonOutline,
} from "react-icons/md";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  const menuItems = [
    { id: "Home", label: "Home", icon: <AiOutlineHome /> },
    { id: "About", label: "About", icon: <MdPersonOutline /> },
    { id: "Skills", label: "Skills", icon: <FaCode /> },
    { id: "Project", label: "Project", icon: <MdOutlineWorkOutline /> },
    { id: "Education", label: "Education", icon: <MdOutlineWorkOutline /> },
    { id: "Contact", label: "Contact", icon: <MdMailOutline /> },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMenuItemClick = (id: string) => {
    setIsOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 z-40 w-full py-3 px-[6vw] md:px-[10vw]
      ${
        scrolled && !isOpen
          ? "bg-linear-to-l from-[#ffb7a5] to-[#ac83ef] shadow-lg"
          : "bg-transparent"
      }
      ${theme === "light" ? "text-black" : "text-white"}`}
    >
      <div className="flex justify-between items-center pt-2">
        <div className="font-semibold cursor-pointer leading-5">
          <span className="logo text-[1.6rem]">Indra</span>
          <span className="surname text-[1.6rem]"> Kumari</span>
        </div>
        <ul className="hidden md:flex items-center gap-6">
          {menuItems.map((i) => (
            <li key={i.id}>
              <button
                onClick={() => handleMenuItemClick(i.id)}
                className="flex items-center gap-2 hover:text-[#ac83ef]"
              >
                <span className="text-lg">{i.icon}</span>
                <span>{i.label}</span>
              </button>
            </li>
          ))}

          <button onClick={toggleTheme}>
            {theme === "light" ? (
              <MdLightMode className="text-2xl" />
            ) : (
              <MdDarkMode className="text-2xl" />
            )}
          </button>

          <a href="https://github.com/Indra-Kumari" target="_blank">
            <FaGithub size={22} />
          </a>
          <a href="https://www.linkedin.com/in/indrakumari/" target="_blank">
            <FaLinkedin size={22} />
          </a>
        </ul>
        <div className="md:hidden">
          {!isOpen && (
            <FiMenu
              className="text-3xl cursor-pointer"
              onClick={() => setIsOpen(true)}
            />
          )}
        </div>
      </div>

      <div
        className={`fixed top-0 left-0 h-screen w-64 z-50 md:hidden
        transform transition-transform duration-300 
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        ${theme === "light" ? "bg-white text-black" : "bg-black text-white"}
        shadow-2xl`}
      >
        <div className="flex justify-end p-4">
          <FiX
            className="text-3xl cursor-pointer"
            onClick={() => setIsOpen(false)}
          />
        </div>

        <div className="flex justify-center mb-5">
          <div
            className={`w-16 p-2 rounded-full ${
              theme === "light" ? "bg-black" : "bg-white"
            }`}
          >
            <img src={logo} alt="Indra Kumari" />
          </div>
        </div>

        <div className="text-center font-semibold mb-5">
          <span className="logo text-[22px]">Indra</span>
          <span className="surname text-[22px]"> Kumari</span>
        </div>

        <ul className="flex flex-col gap-4 px-22">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleMenuItemClick(item.id)}
                className="flex items-center gap-3 text-[16px] hover:text-[#ac83ef]"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            </li>
          ))}
          <div className="mt-2 flex gap-5">
            <button onClick={toggleTheme}>
              {theme === "light" ? (
                <MdLightMode className="text-[20px]" />
              ) : (
                <MdDarkMode className="text-[20px]" />
              )}
            </button>
            <a
              href="https://github.com/Indra-Kumari"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="text-[20px]" />
            </a>

            <a
              href="https://www.linkedin.com/in/indrakumari/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="text-[20px]" />
            </a>
          </div>
        </ul>
        <div className="mt-6 text-center">
          <Button value={"Send"} />
        </div>
      </div>
    </nav>
  );
};

export default Header;
