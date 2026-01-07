import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Button from "../Components/Button";
import LineSVG from "../Components/LineSVG";
const Contact = () => {
  return (
    <div>
      <LineSVG />
      <section
        id="Contact"
        className=" md:text-left text-center px-[6vw] md:px-[10vw]"
      >
        <div className="text-center">
          <h2 data-aos="flip-right" className="text-3xl md:text-4xl">Contact</h2>
        </div>
        <div  data-aos="fade-left" className="shadow-2xl rounded-2xl grid md:grid-cols-2">
          <div className="p-2 py-8 md:p-12">
            <h2 data-aos="flip-right" className="text-[20px] md:text-2xl font-bold mb-4">
              Get in touch
            </h2>
            <div className="space-y-5 text-sm">
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/Indra-Kumari"
                  target="_blank"
                  rel="noopener noreferrer"
                  className=""
                >
                  <FaGithub className="color text-[20px]" />
                </a>
                <span>github.com/Indra-Kumari</span>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.linkedin.com/in/indrakumari/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedin className="color text-[20px]" />
                </a>
                <span className="">linkedin.com/in/indrakumari/</span>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href="https://mail.google.com/mail/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaEnvelope className="color text-[20px]" />
                </a>
                <span>indrakumari1024@gmail.com</span>
              </div>
              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="color text-[20px]" />
                <span>Hyderabad, Sindh</span>
              </div>
              <div className="flex items-center gap-4">
                <FaPhoneAlt className="color text-[20px]" />
                <span>0337-5054550</span>
              </div>
            </div>
          </div>
          <div  data-aos="fade-right" className="p-8 md:p-12">
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm
              focus:outline-none focus:ring-2 focus:ring-[#ac83ef]"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm
              focus:outline-none focus:ring-2 focus:ring-[#ac83ef]"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm
              focus:outline-none focus:ring-2 focus:ring-[#ac83ef]"
              />

              <textarea
                placeholder="Message"
                rows={4}
                className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm resize-none
              focus:outline-none focus:ring-2 focus:ring-[#ac83ef]"
              />
              <div className="text-center mt-2">
                <Button value={"Send"} />
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Contact;
