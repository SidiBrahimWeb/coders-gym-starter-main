import React from "react";
import { Link } from "react-router-dom";

import { SlideUp, SlideLeft } from "../utility/animation";
import { motion } from "framer-motion";
const Banner = ({ image, title, subtitle, link }) => {
  return (
    <section>
      <div className="container ">
        <div
          className="bg-[#f9f9f9] my-5 grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0
     items-center"
        >
          <div className="w-[300px] md:max-w-[400px]">
            <motion.img
              // variants={SlideUp(0.6)}
              className="rounded-[10px] h-[300px] w-[100%]"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.8 }}
              src={image}
              alt="BannerOneImage"
            />
          </div>
          <div
            className="flex flex-col justify-center text-center
       md:text-start lg:max-w-[500px]"
          >
            <motion.h1
              variants={SlideUp(0.6)}
              initial="hidden"
              whileInView={"visible"}
              viewport={{ once: true }}
              className="text-2xl lg:text-4xl capitalize font-playfair font-semibold"
            >
              {title}
            </motion.h1>
            <motion.p
              variants={SlideUp(0.8)}
              initial="hidden"
              whileInView={"visible"}
              viewport={{ once: true }}
              className="text-gray-900 text-2xl py-4"
            >
              {subtitle}
            </motion.p>
            <div className="flex justify-center md:justify-start">
              <motion.button
                nitial="hidden"
                variants={SlideLeft(1.4)}
                animate="visible"
                link={link}
                className="primary-btn"
              >
                Explore More
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
