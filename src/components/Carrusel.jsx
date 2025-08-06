// src/components/CarruselTips.jsx
import React from "react";
import { Carousel } from "react-responsive-carousel";
//uso de libreria correspondiente 
import "react-responsive-carousel/lib/styles/carousel.min.css";
//importacion de las imagenes para el carrusel
import img1 from "../assets/carrusel/1.jpg";
import img2 from "../assets/carrusel/2.jpg";
import img3 from "../assets/carrusel/3.jpg";
import img4 from "../assets/carrusel/4.jpg";
import img5 from "../assets/carrusel/5.jpg";
import img6 from "../assets/carrusel/6.jpg";

export default function CarruselTips() {
  return (
    <Carousel 
      autoPlay 
      infiniteLoop 
      showThumbs={false} 
      showStatus={false}
      interval={4000}
      transitionTime={800}
    >
      <div>
      <img src={img1} alt="Tip 1"style={{ 
    width: "100%", 
    height: "auto", 
    maxHeight: "400px", 
    objectFit: "contain", 
    borderRadius: "8px" 
  }} />
       
      </div>
      <div>
        <img src={img2}alt="Tip 2" style={{ 
    width: "100%", 
    height: "auto", 
    maxHeight: "400px", 
    objectFit: "contain", 
    borderRadius: "8px" 
  }} />
        
      </div>
      <div>
        <img src={img3} alt="Tip 3"  style={{ 
    width: "100%", 
    height: "auto", 
    maxHeight: "400px", 
    objectFit: "contain", 
    borderRadius: "8px" 
  }}/>
       
      </div>
      <div>
        <img src={img4} alt="Tip 3"style={{ 
    width: "100%", 
    height: "auto", 
    maxHeight: "400px", 
    objectFit: "contain", 
    borderRadius: "8px" 
  }} />
      
      </div>
      <div>
        <img src={img5} alt="Tip 3"style={{ 
    width: "100%", 
    height: "auto", 
    maxHeight: "400px", 
    objectFit: "contain", 
    borderRadius: "8px" 
  }} />
       
      </div>
      <div>
        <img src={img6} alt="Tip 3"style={{ 
    width: "100%", 
    height: "auto", 
    maxHeight: "400px", 
    objectFit: "contain", 
    borderRadius: "8px" 
  }} />
       
      </div>
    </Carousel>
  );
}
 