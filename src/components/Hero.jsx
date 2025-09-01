import React from 'react';
import Lion from "../assets/Lion.webp"
import Cat from "../assets/cat.avif"
import Fox from "../assets/fox.avif"
const Hero = () => {
  return (
    <div className="hero">
        <img src={Lion} alt="" width="300px"/>
        <img src={Cat} alt="" width="300px"/>
        <img src={Fox} alt="" width="300px" />
    </div>
  )
}

export default Hero