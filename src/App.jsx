                        
//Task
import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css'

                        
import Navbar from './foodTask/Navbar'
import Banner from './foodTask/Banner';
import Category from './foodTask/Category';
import FoodCard from './foodTask/FoodCard';
import Offers from './foodTask/Offers';
import Footer from './foodTask/Footer';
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