"use client";

import React from "react";
import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight } from "@/app/utils/motion";

const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col xl:flex-row items-center justify-between px-10 xl:px-20 mt-28 xl:mt-40 w-full z-20 gap-10"
    >
      <div className="flex flex-col gap-5 justify-center text-start flex-1">
        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-1 xl:gap-6 mt-2 xl:mt-6 text-3xl xl:text-7xl text-white  font-semibold w-auto h-auto"
        >
          <span>
            <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-400 to-white">
              {" "}
              WHERE{" "}
            </span>
          </span>
        </motion.div>
        <motion.div
          variants={slideInFromLeft(0.8)}
          className="flex flex-col gap-1 xl:gap-6 mt-2 xl:mt-6 text-3xl xl:text-7xl text-white  font-semibold w-auto h-auto"
        >
          <span>
            <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-400 to-white">
              {" "}
              NIGHT{" "}
            </span>
          </span>
        </motion.div>
        <motion.div
          variants={slideInFromLeft(1.1)}
          className="flex flex-col gap-1 xl:gap-6 mt-2 xl:mt-6 text-3xl xl:text-7xl text-white  font-semibold w-auto h-auto"
        >
          <span>
            <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-400 to-white">
              {" "}
              MEETS{" "}
            </span>
          </span>
        </motion.div>
        <motion.div
          variants={slideInFromLeft(1.4)}
          className="flex flex-col gap-1 xl:gap-6 mt-2 xl:mt-6 text-3xl xl:text-7xl text-white  font-semibold w-auto h-auto"
        >
          <span>
            <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-400 to-white">
              {" "}
              STYLES !{" "}
            </span>
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default HeroContent;

{
  /* <motion.div
        variants={slideInFromRight(0.8)}
        className="flex-1 flex justify-center items-center relative"
      >
        <Image
          src="/monitor-screen.png"
          alt="Monitor Screen"
          width={2000}
          height={1600}
          className="w-full h-auto"
        />
        <video
          autoPlay
          muted
          loop
          className="absolute top-[4%] left-[4%] w-[92.5%] h-[70%] object-cover"
        >
          <source src="/typing-main.mp4" type="video/mp4" />
        </video>
      </motion.div> */
}

//  <motion.div
//         variants={slideInFromRight(0.8)}
//         className="flex-1 flex justify-center items-center relative"
//       >
//         <Image
//           src="/monitor-frame.png"
//           alt="Monitor Screen"
//           width={2000}
//           height={1600}
//           className="w-full h-auto"
//         />
//         <video
//           autoPlay
//           muted
//           loop
//           className="absolute top-[7.5%] left-[4%] w-[91%] h-[75%] object-cover"
//         >
//           <source src="/typing-main.mp4" type="video/mp4" />
//         </video>
//       </motion.div>
