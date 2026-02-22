import { CiSearch } from "react-icons/ci";
import HeroImage from "../assets/dumbell.png";
import { SlideRight, SlideLeft } from "../utility/animation";
import { motion } from "framer-motion";
const Hero = () => {
  return (
    <section>
      <div
        className="container items-center grid grid-cols-1  md:grid-cols-2
       min-h-[650px] relative"
      >
        {/* Brand Info */}
        <div
          className="flex flex-col justify-center
         py-14 md:py-0"
        >
          <div className="text-center md:text-left space-y-6">
            <motion.h1
              variants={SlideRight(0.6)}
              initial="hidden"
              animate="visible"
              className="text-5xl lg:text-6xl font-bold
          leading-relaxed xl:leading-normal"
            >
              Gym Gives you the perfect{" "}
              <span className="text-primary">Health</span>
              <span> </span>
            </motion.h1>
            <motion.p
              variants={SlideRight(1.2)}
              initial="hidden"
              animate="visible"
              className="text-gray-600 xl:max-w-[500px]"
            >
              It is a long established fact that a reader will be by readable
              contentof a page when are best product
            </motion.p>
          </div>
          {/* Button Section */}
          <motion.div
            variants={SlideRight(1.6)}
            initial="hidden"
            animate="visible"
            className="flex justify-center  items-center gap-8 mt-4 
          md:justify-start"
          >
            <button
              className="primary-btn flex items-center gap-2 
           "
            >
              {" "}
              Order Now
            </button>
            <button
              className="flex justify-center items-center
            gap-2"
            >
              <CiSearch />
              Watch Now
            </button>
          </motion.div>
        </div>
        {/* Hero Image */}
        <div className="">
          <motion.img
            initial="hidden"
            variants={SlideLeft(0.8)}
            animate="visible"
            className="w-[350px] md:w-[550px]
            xl:w-[700px] drop-shadow"
            src={HeroImage}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
