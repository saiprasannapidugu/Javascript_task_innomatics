// //creating element
// let elem=document.createElement('h1')
//  //adding content

//  elem.innerText="Welcome to React using index.js--DOM manuplation"

//  //accessing div element ==>which has id root

//  document.getElementById('root').appendChild(elem)

//Second way using react and react-dom(prior to ES6)

// let React=require('react')   //
// let ReactDOM=require('react-dom')  //render()

// ReactDOM.render(<h1>Welcome to React using react &react-dom</h1>,document.getElementById('root'),()=>{
//   console.log('i am a callback function');
// })

//With Es6

// import React from 'react';
// import ReactDOM from 'react-dom';

// ReactDOM.render(<h1>Welcome to React using react &react-dom</h1>,document.getElementById('root'),()=>{
//   console.log('i am a callback function');
// })

//Latest version
// import React from 'react';
// import ReactDOM from 'react-dom/client';

// let myrootelem=ReactDOM.createRoot(document.getElementById('root')) //where to show

// myrootelem.render(<h1>Welcome to React using Create root</h1>)

//Comcised verison
// import React from 'react';
// import ReactDOM from 'react-dom/client';

// ReactDOM.createRoot(document.getElementById('root')).render(<h1>Welcome to React using Create root</h1>)

//wrapping in array
// import React from 'react';
// import ReactDOM from 'react-dom/client';

// ReactDOM.createRoot(document.getElementById('root')).render([
//     <h1>Welcome to React using Create root</h1>,
//     <h2>This is just begining</h2>,
//     <p>wrapping the multiple elements using three ways</p>
// ]
// )

//wrapping in HTML element
// import React from 'react';
// import ReactDOM from 'react-dom/client';

// ReactDOM.createRoot(document.getElementById('root')).render(
//     <div>
//     <h1>Welcome to React using Create root</h1>
//     <h2>This is just begining</h2>
//     <p>wrapping the multiple elements using three ways</p>
//     </div>

// )

//wrapping in fragment tages
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// ReactDOM.createRoot(document.getElementById('root')).render(
//     <React.Fragment>
//     <h1>Welcome to React using Create root</h1>
//     <h2>This is just begining</h2>
//     <p>wrapping the multiple elements using three ways</p>
//     </React.Fragment>

// )

//angular fragments
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// ReactDOM.createRoot(document.getElementById('root')).render(
//     <>
//     <h1>Welcome to React using Create root</h1>
//     <h2>This is just begining</h2>
//     <p>wrapping the multiple elements using three ways</p>
//     </>

// )

//JSX expression {}

// import React from 'react';
// import ReactDOM from 'react-dom/client';
// let myname='prasanna'
// ReactDOM.createRoot(document.getElementById('root')).render(
//     <>
//     <h1>Good morning {myname}</h1>
//     </>

// )


//task
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// let x='Heroine'
// let y='Hero'
// let amount=100
// let amount2=300
// let ex=600
//  ReactDOM.createRoot(document.getElementById('root')).render(
//     <>
//     <h1>{x}: Hi, {y} !</h1>
//     <h1>{y}:Hello,{x}!</h1>
//     <p>{x}:How much did you spend yesterday?</p>
//     <p>{y}: I spent {amount} RS on coffee, {amount2} Rs on KFC,and {ex} Rs on other expenses. </p>
//     <p>{x}: Okay! Your total expenses are {amount+amount2+ex} Rs</p>
//     <p>{y}:Yes, that's correct .I'll try to spend less next time</p>
//     <p contentEditable='true'>Hello everyone</p>
//     </>
//  )

//external css
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import './index.css'
//  ReactDOM.createRoot(document.getElementById('root')).render(
//     <>
//     <h1 id='heading'>Welcome to React-styling</h1>
//    <div className='imgdiv'>
//      <img src='https://picsum.photos/200/300' alt=''/>
//    </div>
//     <p>This is just a begining</p>
//     </>
//  )

//internal css
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// let headingobj={
//      color: "navy",
//     backgroundColor: "yellow",
//     textAlign: "center",
//     fontFamily:"Lucida handwriting"
// } 
// let image={
//      display: "flex",
//     flexDirection: "row",
//     justifyContent: "center",
//     alignitems: "center"
// }
// let para={
//      textAlign: 'center',
//     color: 'blue'
// }
//  ReactDOM.createRoot(document.getElementById('root')).render(
//     <>
//     <h1 style={headingobj}>Welcome to React-styling</h1>
//    <div style={image}>
//      <img src='https://picsum.photos/200/300' alt=''/>
//    </div>
//     <p style={para}>This is just a begining</p>
//     </>
//  )

// Inline css
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// ReactDOM.createRoot(document.getElementById('root')).render(
//     <>
//     <h1 style={{color: "white",backgroundColor: "black",textAlign: "center",fontFamily:"Lucida handwriting"}}>Welcome to React-styling</h1>
//     <div style={{display: "flex",flexDirection: "row",justifyContent: "center",alignitems: "center"}}>
//       <img src='https://picsum.photos/200/300' alt=''/>
//     </div>
//     <p style={{textAlign: 'center',color: 'blue'}}>This is just a begining</p>
//     </>
// )

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'
let greet="";
let message="";
let emoji="";
let styling={}
let bodystyling={}

let cd=new Date(2026,10,26,22,30);
let time=cd.getHours();
if(time>=5 && time<12){
  greet='Good Moring!';
  message='A beautiful day is waiting for you. Make it count!'
  emoji = "🌅";

  styling={
    backgroundColor:"#FFF1E4",
    color:"#a3123e"
  }
  bodystyling={
    backgroundColor:"#F1E3C4"
  }
}

else if(time>=12 && time<17){
  greet='Good Afternoon!';
  message='Keep going! you are doing great.Enjoy your afternoon!'
  emoji = "☀️";

  styling={
    backgroundColor:"#F3F6F4",
    color:"#9a5b00"
  }
  bodystyling={
    backgroundColor:"#60C1E5"
  }

}

else{
  greet='Good Night!'
  message='Relax your mind and get ready for a fresh tomorrow.'
  emoji = "🌙";
  styling={
    backgroundColor:"#1e293b",
    color: "white"
  }
  bodystyling={
    backgroundColor:"#1D356D"
  }
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <>
  <div id='page' style={bodystyling}>
    <h1 id='heading'>MY DAY.</h1>
  <div id='container'>
  <div id='card' style={styling}>
    <p>A MESSAGE JUST FOR YOU</p>
    <div id='emoj'>{emoji}</div>
    <h1>{greet}</h1>
    <p>{message}</p>
    <hr/>
    <table>
      <tr>
        <td>DATE</td>
        <td>TIME</td>
      </tr>
      <tr>
        <td>{cd.toLocaleDateString('en-GB')}</td>
        <td>{cd.toLocaleTimeString('en-US',{
          hour:'numeric',
          minute:'2-digit',
          hour12:true
        })}</td>
      </tr>
    </table>
    <button>MAKE TODAY AMAZING</button>

    
  </div>
  </div>
  </div>
  </>
)
