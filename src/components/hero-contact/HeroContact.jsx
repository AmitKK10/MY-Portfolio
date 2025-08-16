import React, { useState } from 'react';
import './HeroContact.css';
import HeroImg from '../../assets/hero4-img.avif';
import emailjs from '@emailjs/browser';

const HeroContact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const inputChangeHandler = (event, field) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: event.target.value,
    }));
  };

  const submitHandler = (event) => {
    event.preventDefault();

 
    const templateParams = {
      from_name: formData.name,
      email: formData.email,     // keep this
      reply_to: formData.email,  // ADD this
      phone: formData.phone,
      message: formData.message,
      time: new Date().toLocaleString(),
    };
    

    emailjs.send(
      'service_it2tqb9', // your actual service ID
      'template_ykobera', // your actual template ID
      templateParams,
      '9bR2hnwbk7idoxrQn' // your user/public key
    )
    
    .then((response) => {
      console.log('SUCCESS!', response.status, response.text);
      setShowSuccess(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setShowSuccess(false), 4000);
    })
    
    
      .catch((err) => {
        console.log('FAILED...', err);
      });
  };

  return (
    <div className="hero">
      <div className="mask">
        <img className="hero-img" src={HeroImg} alt="Hero Background" />
      </div>
      <div className="content">
        <form className="contactForm" onSubmit={submitHandler}>
          <h3>Contact Us</h3>
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(event) => inputChangeHandler(event, "name")}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(event) => inputChangeHandler(event, "email")}
            required
          />
          <input
            type="text"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={(event) => inputChangeHandler(event, "phone")}
          />
          <textarea
            placeholder="Message"
            value={formData.message}
            onChange={(event) => inputChangeHandler(event, "message")}
            required
          ></textarea>
          <button type="submit">Send Message</button>
        </form>

        {showSuccess && (
          <div style={{ marginTop: '1rem', color: 'lightgreen', fontWeight: 'bold' }}>
            Sent Successfully! We will get back to you soon.
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroContact;
