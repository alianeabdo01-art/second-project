import React from 'react';
import logo from "./assets/logo.webp";
import il from "./assets/il.svg";
import "./Home.css"

export default function Home() {
  return (
    <div className='home'>
     <div className="container">
       <img src={il} alt="illustration" />
       <span className="badge">learning</span>
       <p className="date">Published 21 Dec 2023</p>
       <h1 className="title">HTML & CSS foundations</h1>
       <p className="description">
         These languages are the backbone of every website,
         defining structure, content, and presentation.
       </p>
       <div className="author">
         <img src={logo} alt="Greg Hooper" />
         <span className="author-name">Greg Hooper</span>
       </div>
     </div>
    </div>
  );
}