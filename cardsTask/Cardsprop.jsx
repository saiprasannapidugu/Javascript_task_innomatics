import React from 'react'
import './cardsprop.css'

export default function Cardsprop(props) {
  return (
    <div>
      <div id='card'>
        <img src={props.url} alt='Movie'/>
        <h1 >{props.num}</h1>
      </div>
     
    </div>
  )
}
