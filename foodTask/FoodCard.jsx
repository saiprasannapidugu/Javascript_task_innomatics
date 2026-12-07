import React  from "react";
// import ReactDOM from 'react-dom/client'
import './FoodCard.css'

function FoodCard(props){
    return(
        <>
             <div class='food-card'>
                <img src={props.url} alt='food'/>
                <div id='heading-price'>
                    <h4 style={{paddingLeft:'20px'}}>{props.name}</h4>
                <h4 style={{color:'orangered'}}>{props.price}</h4>
                </div>
                <p style={{paddingLeft:'20px',color:'gray',marginBottom:'5px',marginTop:'5px'}}>{props.desc}</p>
                <hr/>
                <div id="rating">
                <p>⭐ {props.rating} </p>
                <p>{props.time}</p>
                </div>
            </div>

        </>
    )
}
export default FoodCard;