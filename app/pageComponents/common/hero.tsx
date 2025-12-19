import React from "react";
import HeroContent from "../sub/heroContent";

const Hero = () => {
  return (
    <div className="relative flex flex-col h-[calc(100vh-6rem)] w-full">
      <video
        autoPlay
        muted
        loop
        className="absolute left-0 z-1 w-full h-[calc(100vh-6rem)] object-cover"
      >
        <source src="/main-hero.mp4" type="video/mp4" />
      </video>
      <HeroContent />
    </div>
  );
};

export default Hero;
