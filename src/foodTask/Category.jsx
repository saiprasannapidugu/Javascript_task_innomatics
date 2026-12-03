import React from "react";
import ReactDOM from 'react-dom/client';

import './Category.css'
function Category(){
    return(
        <>
        <p style={{color:'orangered',fontFamily:"sans-serif", paddingLeft:'60px',paddingTop:'40px'}}>EXPLORE</p>
        <h1 style={{paddingLeft:"70px",paddingBottom:'30px'}}>Browse by category</h1>
        <div id='container'>
            <div class='small-cards'>
            <p style={{fontSize:'30px'}}>🍕</p>
            <p>Pizza</p>
        </div>
        <div class='small-cards'>
            <p style={{fontSize:'30px'}}>🍔</p>
            <p>Burgers</p>
        </div>
        <div class='small-cards'>
            <p style={{fontSize:'30px'}}>🍛</p>
            <p>Biryani</p>
        </div>
        <div class='small-cards'>
            <p style={{fontSize:'30px'}}>🍰</p>
            <p>Desserts</p>

        </div>

        </div>

        </>
    )
}
export default Category;