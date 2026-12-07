import React from 'react';
import ReactDOM from 'react-dom/client';
import './Navbar.css'

class Navbar extends React.Component{
    render(){
        return(
            <>
              <div id='navbar'>
                <nav>
                <h1>FullStack Foodie<b style={{color:'orangered'}}>Hub</b></h1>
                <ul>
                    <li>Home</li>
                    <li>Menu</li>
                    <li>Offers</li>
                    <li>About</li>
                </ul>
                <button>Login</button>
              </nav>
              </div>
            </>
        )
    }
}
export default Navbar;