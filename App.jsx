// import React from 'react';
// import ReactDOM from 'react-dom/client';
// class App extends React.Component{
//     render(){
//         return(
//             <>
//             <h1>welcome to react components</h1>
//             <p>here we are using class component</p>
//             </>
//         )
//     }
// }
// export default App;

// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import CompOne from './CompOne';
// import CompTwo from './CompTwo';


// function App(){
//     return(
//         <>
//          <CompOne/>
//          <CompOne/>
//          <CompTwo/>
//         </>
//     )
// }
// export default App;


//exports and imports
// import React from 'react';
// import ReactDOM from 'react-dom/client'

// import Myname from './ExportsAndImports'; //default import
// import { lastName } from './ExportsAndImports';  //named import
// import {midName} from './ExportsAndImports'

//concised version
// import Myname ,{ lastName,midName} from './ExportsAndImports';
// function App(){
    //     return(
//         <>
//         <h1>My name is :{Myname}</h1>
//         <h1>My last name is:{lastName}</h1>
//         <h1>my mid name:{midName}</h1>
//         </>
//     )
// }
// export default App;
        
//function example
// import React from 'react';
// import ReactDOM from 'react-dom/client'
// import add,{sub,mul,div} from './ExportsAndImports'
// let sumans=add()
// let subans=sub(50,10)
// let mulans=mul(20,3)
// let divans=div(20,5)
// function App(){
//     return(
//         <>
//         <h1>{sumans}</h1>
//         <h1>{subans}</h1>
//         <h1>{mulans}</h1>
//         <h1>{divans}</h1>
//         </>
 //     )
// }
// export default App;
                
//component example
                
// import React  from "react";
// import ReactDOM from 'react-dom/client'
                
// import ExpandImp,{Hero,Zero}  from "./ExportsAndImports";
// function App(){
//     return(
//         <>
//         <ExpandImp/>
//         <Hero/>
//         <Zero/>
//         </>
//     )
// }
// export default App;
                        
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