import React from 'react';
import ReactDOM from 'react-dom/client';
import './Footer.css'
function Footer(){
    return(
        <>
        <div id='footerconatiner'>
            <div>
                <h1>FullStack Foodie<b style={{color:'orangered'}}>Hub</b></h1>
            <p>Bringing happiness to your table,one meal at a time.</p>
            </div>
            <div>
                <h3>Explore</h3>
                <p> Home &bull; Menu &bull; Offers </p>
            </div>
            <div>
                <h3>Contact</h3>
                <p>hello@foodiehub.com</p>
                <p>+91 9876543210</p>
            </div>
        </div>
        </>
    )
}
export default Footer;