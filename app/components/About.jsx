import { assets, infoList } from "@/assets/assets";
import Image from "next/image";

const About = () => {
  return (
    <div id="about" className="w-full px-[12%] py-10 scroll-mt-20 bg-gray-50">
      {/* Section Heading */}
      <div className="text-center mb-10">
        <h4 className="text-blue-600 text-lg font-semibold uppercase tracking-wide mb-2">
          Introduction
        </h4>
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 font-Ovo">
          About Me
        </h2>
      </div>

      {/* Content Section */}
      <div className="flex flex-col md:flex-row items-center gap-10">
        
        {/* Left Side: Text + Info */}
        <div className="flex-1 text-center md:text-left">
          <p className="mb-10 max-w-2xl font-Ovo text-gray-700">
            I am passionate about <span className="font-semibold">Web Development</span> 
            and <span className="font-semibold">UI/UX Design</span>, which fuel my confidence 
            in both technology and creativity. I love crafting intuitive user interfaces 
            and designing engaging prototypes that deliver seamless, user-friendly experiences. 
            My goal is to merge aesthetic design with functional development, creating digital 
            solutions that not only look beautiful but also feel effortless for users.
          </p>

          {/* Info List */}
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {infoList.map(({ icon, title, description }, index) => (
              <li
                key={index}
                className="flex items-center gap-4 p-4 bg-white shadow-md rounded-xl hover:shadow-lg transition"
              >
                <Image src={icon} alt={title} className="w-10 h-10" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
                  <p className="text-gray-600 text-sm">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side: Profile Image */}
        <div className="flex-1 flex justify-center">
          <Image
            src={assets.profile_imag}
            alt="User"
            className="w-64 sm:w-80 rounded-3xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
