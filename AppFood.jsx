//Task
import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css'


import Navbar from './Navbar'; 
import Banner from './Banner';
import Category from './Category';
import FoodCard from './FoodCard';
import Offers from './Offers';
import Footer from './Footer';                     
                        
function App(){
return(
<>
    <Navbar/>
    <Banner/>
    < Category />
    <FoodCard/>
    <Offers/>
    <Footer/>
                        
</>
)
}
export default App;
