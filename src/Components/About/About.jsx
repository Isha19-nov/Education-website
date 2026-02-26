import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'


const About = ({setPlayState}) => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about_img} alt="" className='about-img'/>
            <img src={play_icon} alt="" className='play_icon' onClick={()=>{setPlayState(true)}}/>

        </div>
        <div className="about-right">
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nuturing Tomorrow's Leaders Today</h2>
            <p>Our education website is a modern learning platform created to help students understand concepts clearly and confidently.
            We offer well-structured lessons, easy explanations, visual learning resources, 
            practice exercises, and expert guidance to make learning engaging and effective.
            Whether you’re revising basics or mastering advanced topics, our goal is to support 
            students at every step of their academic journey and help them achieve their full potential.</p>
            <p>Established with a commitment to academic rigor and intellectual growth, our university offers 
            diverse programs supported by experienced faculty, modern facilities, and a strong research foundation.
            We strive to create an inclusive environment that promotes lifelong learning and professional excellence.</p>
        </div>
    </div>
  )
}

export default About