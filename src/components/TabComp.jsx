import { ProductsData } from "../mockData/data";
import { useState } from "react";
import { motion } from "framer-motion";
import { SlideLeft } from "../utility/animation";

const TabComp = () => {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Yoga", "Fitness", "Muscles"];
  const filtterCards =
    activeTab === "All"
      ? ProductsData
       : ProductsData.filter((card) => card.category === activeTab);
  return (
    <section>
      <div className="container">
        <div className="flex-col items-center space-x-4  space-y-6 sm:space-x-8 my-10 ">
          {tabs.map((tab) => {
            return (
              <button
                onClick={() => setActiveTab(tab)}
                className={`py-2  px-8 text-3xl  rounded-2xl
                  ${
                    activeTab === tab ? "bg-primary text-white" : "bg-gray-200"
                  }`}
                key={tab}
              >
                {tab}
              </button>
            );
          })}
        </div>
        <div
          className=" grid gap-6 grid-cols-1 sm:grid-col- md:grid-cols-2
         lg:grid-cols-3 items-center "
        >
          {filtterCards.map((card) => {
            return (
              <motion.div
                variants={SlideLeft(0.5)}
                initial="hidden"
                whileInView="visible"
                key={card.id}
                className="p-4 border rounded shadow-sm space-y-2"
              >
                <img className="w-full max-h-[200px] " src={card.image} />
                <p>{card.title}</p>
                <p>{card.info}</p>
                <p>{card.price}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TabComp;
