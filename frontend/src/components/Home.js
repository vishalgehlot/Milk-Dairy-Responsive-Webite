import React from 'react';
import './Home.css';
import About from './About';
import Footer from './Footer'
import Contact from './Contact';
import Services from './Services';

const Home = () => {
  return <>
    <div className="container-fluid p-0" id="#">
      <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="https://media.istockphoto.com/id/1081034470/vector/cow-with-milk-can.jpg?s=612x612&w=0&k=20&c=vwBQkc8hgthltXw6Uzb_F2dUw8GllLhnK6xdTyMT4xg=" className="d-block w-100 custom-carousel-image" alt="Slide 1" />
          </div>
          <div className="carousel-item">
            <img src="https://media.istockphoto.com/id/692897092/vector/milk-farm.jpg?s=612x612&w=0&k=20&c=ptiKsjz2ebGroSDjs9oM6rOShqopcgAmNFmkFNT7QFQ=" className="d-block w-100 custom-carousel-image" alt="Slide 2" />
          </div>
          <div className="carousel-item">
            <img src="https://media.istockphoto.com/id/1081031724/vector/milk-can.jpg?s=612x612&w=0&k=20&c=sA7GNC_lAcmqYpLtjLKDXOUEsCiPu3dBsmI14yPRZqo=" className="d-block w-100 custom-carousel-image" alt="Slide 3" />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
    <About />
    <Services/>
    <Contact/>
    <Footer />
  </>
};


export default Home;
