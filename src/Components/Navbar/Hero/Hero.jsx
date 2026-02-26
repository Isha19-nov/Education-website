import React from 'react'
import './Hero.css'
import dark_arrow from '../../../assets/dark-arrow.png' 
const Hero = () => {

 const handleExplore = () => {
    document.getElementById('programs').scrollIntoView({
      behavior: 'smooth'
    })
  }

  return (
    <div className='hero container'>
      <div className="hero-text">
        <h1>We ensure better education for better world</h1>
        <p>A learning platform designed to make education easy, engaging, and accessible for every student. Explore interactive lessons, clear explanations, practice quizzes, and expert guidance—all in one place.</p>
        <button className='btn' onClick={handleExplore}>Explore more<img src={dark_arrow} alt="" /></button>
      </div>
    </div>
    
  )
}

export default Hero