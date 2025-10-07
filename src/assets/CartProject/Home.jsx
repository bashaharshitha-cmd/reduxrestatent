import React,{useState} from 'react';
import Menu from './Menu';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';



function Home() {
  
  
  const navigate = useNavigate();


  
  return (
    <>
    <div className="home-container">
      {/* Left side content */}
      <div className="home-left">
        <h1>Welcome to Our Food Paradise!</h1>
        <p>Delicious pizzas, burgers, and drinks delivered straight to you.</p>
        <button  onClick={() => navigate('/menu')}>Order Now</button>
      </div>

      {/* Right side image */}
      <div className="home-right">
        <img
          className="home-image"
          src="https://png.pngtree.com/png-vector/20241211/ourmid/pngtree-authentic-italian-pizza-with-cheese-and-fresh-vegetable-toppings-png-image_14714611.png"
       />
      </div>
      
    </div>
    <div>
      <Menu/>
    </div>
    <div>
      <Footer/>
    </div>
    </>
    
  );
}

export default Home;
