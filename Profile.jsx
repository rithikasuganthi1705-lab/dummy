import React from 'react'
import ProfileImage from "../assets/profile.png"
import "./Profile.css"
function Profile() {
  return (
    <div className='profile-card'>
        <img className='profile-img' src={ProfileImage} alt="image" />
        <h2 className='profile-name'>S.RITHIKA</h2>
        <h3 className='profile-course'>REACT DEVELOPER</h3>
        <p className='description'>React JS is a JavaScript library used to build modern, dynamic, and responsive user interfaces. It enables component-based development, reusable UI elements, and efficient rendering to create interactive web applications.</p>
        <button className='profile-btn'>View More</button>
    </div>
  )
}

export default Profile