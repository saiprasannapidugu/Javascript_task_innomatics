import React from "react";
import ReactDOM from 'react-dom/client'
import './Banner.css'

function Banner(){
    return(
        <>
        <div id='banner'>
            <div id='leftdata'>
                <p style={{color:'orangered',fontFamily:"sans-serif",fontSize:'13px'}}>GOOD FOOD, GOOD MOOD</p>
            <h1 style={{fontSize:'50px'}}>Delicious food,<br/>delivered to your<br/>door!</h1>
            <p style={{color:'#868f96'}}>Discover Your favourite meals from the best restaurants around<br/>you.</p>
            <input type="text" style={{height:'40px',width:"490px",border:'none', borderRadius:'15px'}} placeholder=" 🔍︎       Search your favourite food.." /> 
            </div>
            <div id='rightdata'>
                <img src='https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' id='pizza'/>

            </div>
        </div>
        </>
    )
}
export default Banner;