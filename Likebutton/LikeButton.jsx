import React, { useState } from 'react'
import "./likebutton.css"
export default function LikeButton() {
    let [like,Mylike]=useState('🤍')
  return (
    <div id='body'>
   <div id='smallbox'>
    <h1>React Like Button</h1>
    <p>Show some love!</p>
    <div id='circle'><button onClick={()=>{like==='🤍'?Mylike('❤️'):Mylike('🤍')}}
      >
        {like}
        </button></div>
   </div> 
    </div>
  )
}

