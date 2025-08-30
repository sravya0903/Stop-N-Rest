import React from "react";
import "./ImageSlider.css";
 
const images = [
  "https://www.amesbostonhotel.com/wp-content/uploads/2022/02/Desain-Interior-Kamar-Hotel-Modern.jpg",
  "https://th.bing.com/th/id/OIP.eUmRjpZOz3-yqS_-wEwRPQHaE8?w=276&h=184&c=7&r=0&o=7&pid=1.7&rm=3",
  "https://th.bing.com/th/id/OIP.lzxTmkT_jAMrNnvuscBiEgHaE8?rs=1&pid=ImgDetMain",
  "https://th.bing.com/th/id/OIP.hg-sCXuOn5LTZKW1o3pSwAHaE8?w=330&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
  "https://th.bing.com/th/id/OIP.5BqcP4FZbXJHyF-DNo9EwAHaEH?w=263&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
  "https://th.bing.com/th/id/OIP.sLlAVnIuVQdgGi8nXz6WuAHaE7?w=247&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
  "https://th.bing.com/th/id/OIP.7J2dR6mL5Elyd6lV8BTMVwHaEj?w=257&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
  "https://th.bing.com/th/id/OIP.TYGWrQovXovoPUaukTV0PQHaEK?w=283&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
  "https://th.bing.com/th/id/OIP.ABqXFuAsE0hP1jEjf1dGBAHaFj?w=210&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
  "https://th.bing.com/th/id/OIP.tWVynOASk3_JJcXZY5lADQHaE8?w=254&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
];
 
const ImageSlider = () => {
  return (
<div  
    className="slider-container">
<h2 className="slider-title">Indulge in Unmatched Luxury</h2>
<div className="slider-track">
        {images.map((src, index) => (
<img key={index} src={src} alt={`img-${index}`} className="slider-image" />
        ))}
        
        {images.map((src, index) => (
<img key={index + 10} src={src} alt={`img-copy-${index}`} className="slider-image" />
        ))}
</div>
</div>
  );
};
 
export default ImageSlider;