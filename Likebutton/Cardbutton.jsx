import React,{ useState } from 'react'
import "./cardbutton.css"
export default function Cardbutton() {
    let [like,Mylike]=useState('🤍')
    let [count,Mycount]=useState(0)
   
  return (
    <div id='container'>
      <div id='maincard'>
         <div id='head'>
            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC0whYaFbhFdt4Z-O9rQVmY3VMXJno1pjLYPzjM5QahDTwZgw-WydBSFI&s' alt='hero'/> 
            <h3>Hero</h3>
         </div>
         <img id='movie' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2mBulhPCe0spBCKshdvcHgwTP7dYKIOCjhgT9WLAn3g&s=10' alt='movie'/>
         <div id='like'>
            <button onClick={()=>{Mylike(like==='🤍'?'❤️':'🤍') 
                Mycount(like === '🤍' ? 1:0)}}>{like}
        </button>
        <p>{count} Like</p>
         </div>
         <p id='caption'><b>Caption:</b> Fear is a choice. I choose to rule.</p>
      </div>
    </div>
  )
}
