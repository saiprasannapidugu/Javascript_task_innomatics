import React  from "react";
import ReactDOM from 'react-dom/client'
import './FoodCard.css'

function FoodCard(){
    return(
        <>
            <p style={{color:'orangered',fontFamily:'sans-serif' ,paddingTop:'60px',paddingLeft:'60px'}}>CUSTOMER FAVOURITES</p>
            <div id='headingblock'>
            <h1>Popular dishes</h1>
            <p style={{color:'#718381'}}>Fresh picks,loved by everyone</p>
            </div>
           <div id='foodcontainer'>
             <div class='food-card'>
                <img src='https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
                <div id='heading-price'>
                    <h4 style={{paddingLeft:'20px'}}>Margherita Pizza</h4>
                <h4 style={{color:'orangered'}}>₹249</h4>
                </div>
                <p style={{paddingLeft:'20px',color:'gray',marginBottom:'5px',marginTop:'5px'}}>Classic cheese & tomato</p>
                <hr/>
                <div id="rating">
                <p>⭐ 4.5 </p>
                <p>25-30 min</p>
                </div>
            </div>
            <div class='food-card'>
                <img src='https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
                <div id='heading-price'>
                    <h4 style={{paddingLeft:'20px'}}>Cheese Burger</h4>
                <h4 style={{color:'orangered'}}>₹149</h4>
                </div>
                <p style={{paddingLeft:'20px',color:'gray',marginBottom:'5px',marginTop:'5px'}}>Juicy and full of flavour</p>
                <hr/>
                <div id="rating">
                <p>⭐ 4.3 </p>
                <p>20-25 min</p>
                </div>
            </div>
            <div class='food-card'>
                <img src='https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
                <div id='heading-price'>
                    <h4 style={{paddingLeft:'20px'}}>Chicken Biryani</h4>
                <h4 style={{color:'orangered'}}>₹299</h4>
                </div>
                <p style={{paddingLeft:'20px',color:'gray',marginBottom:'5px',marginTop:'5px'}}>Aromatic dum biryani</p>
                <hr/>
                <div id="rating">
                <p>⭐ 4.8 </p>
                <p>30-35 min</p>
                </div>
            </div>
            <div class='food-card'>
                <img src='https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
                <div id='heading-price'>
                    <h4 style={{paddingLeft:'20px'}}>Chocolate Brownie</h4>
                <h4 style={{color:'orangered'}}>₹99</h4>
                </div>
                <p style={{paddingLeft:'20px',color:'gray',marginBottom:'5px',marginTop:'5px'}}>Rich and fudgy delight</p>
                <hr/>
                <div id="rating">
                <p>⭐ 4.6 </p>
                <p>15-20 min</p>
                </div>
            </div>

           </div>

        </>
    )
}
export default FoodCard;