import React, { Component } from 'react';
import './HeroProjects.css';
import HeroImg from '../../assets/hero5-img.avif';

class HeroProjects extends Component {
  render() {
    return (
      <>
        <div className="hero">
          <div className="mask">
            <img className="hero-img" src={HeroImg} alt="Hero Background" />
          </div>
          <div className="content">
          <h1>Drop Us a Message</h1>
          <p>We’ll get back to you ASAP!</p>

            <div>
            
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default HeroProjects;
