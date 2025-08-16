import React from 'react';
import './Hero.css';
import HeroImg from '../../assets/hero-img.png';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="hero">
      <div className="mask">
        <img className="hero-img" src={HeroImg} alt="Hero Background" />
      </div>

      <div>
        <div className='content'>
      <p>Hi, I'm AMIT K K</p>
      <h1>WEb</h1>
      </div>
        
  <div>
        
          <Link to='/projects' className='btn'>PROJECTS</Link>
          <Link to='/contact' className='btn'>CONTACT</Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
