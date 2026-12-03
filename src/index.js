//Task-1

// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import './index.css'
// let greet="";
// let message="";
// let emoji="";
// let styling={}
// let bodystyling={}

// let cd=new Date(2026,10,26,9,30);
// let time=cd.getHours();
// if(time>=5 && time<12){
//   greet='Good Moring!';
//   message='A beautiful day is waiting for you. Make it count!'
//   emoji = "🌅";

//   styling={
//     backgroundColor:"#FFF1E4",
//     color:"#a3123e"
//   }
//   bodystyling={
//     backgroundColor:"#F1E3C4"
//   }
// }

// else if(time>=12 && time<17){
//   greet='Good Afternoon!';
//   message='Keep going! you are doing great.Enjoy your afternoon!'
//   emoji = "☀️";

//   styling={
//     backgroundColor:"#F3F6F4",
//     color:"#9a5b00"
//   }
//   bodystyling={
//     backgroundColor:"#60C1E5"
//   }

// }

// else{
//   greet='Good Night!'
//   message='Relax your mind and get ready for a fresh tomorrow.'
//   emoji = "🌙";
//   styling={
//     backgroundColor:"#1e293b",
//     color: "white"
//   }
//   bodystyling={
//     backgroundColor:"#1D356D"
//   }
// }
// ReactDOM.createRoot(document.getElementById('root')).render(
//   <>
//   <div id='page' style={bodystyling}>
//     <h1 id='heading'>MY DAY.</h1>
//   <div id='container'>
//   <div id='card' style={styling}>
//     <p>A MESSAGE JUST FOR YOU</p>
//     <div id='emoj'>{emoji}</div>
//     <h1>{greet}</h1>
//     <p>{message}</p>
//     <hr/>
//     <table>
//       <tr>
//         <td>DATE</td>
//         <td>TIME</td>
//       </tr>
//       <tr>
//         <td>{cd.toLocaleDateString('en-GB')}</td>
//         <td>{cd.toLocaleTimeString('en-US',{
//           hour:'numeric',
//           minute:'2-digit',
//           hour12:true
//         })}</td>
//       </tr>
//     </table>
//     <button>MAKE TODAY AMAZING</button>

    
//   </div>
//   </div>
//   </div>
//   </>
// )

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from "./App"

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  <App/>
  </React.StrictMode>
)
