import React from 'react';
import RaectDOM from 'react-dom/client'

import './Offers.css'

function Offers(){
    return(
        <>
        <div class='offers'>
            <div id='offers-conatiner'>
           <div id='leftdata'>
            <p style={{color:'orangered',fontFamily:'monospace'}}>LIMITED TIME OFFERS</p> 
           <h1>Good food deserves<br/>a great deal!</h1>
           <p style={{color:'gray'}}>Enjoy 20% OFF on your first order</p>
           <div id='code'> Use code: FIRST20</div>
           </div>
           <div id='Rightdata'>
            <h1>20%</h1>
            <p>OFF</p>
           </div>
           
        </div>
        </div>
            
        </>
    )
}
export default Offers;