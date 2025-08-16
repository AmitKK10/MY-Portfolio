import React, { Component } from 'react';
import './Hero2.css';
import HeroImg from '../../assets/hero2-img.avif';
import { Link } from 'react-router-dom';

class Hero2 extends Component {
  render() {
    return (
      <div className="hero">
        <div className="mask">
          <img className="hero-img" src={HeroImg} alt="Hero Background" />
        </div>
      </div>
    );
  }
}

export default Hero2;
