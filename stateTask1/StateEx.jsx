import React, { Component } from 'react'
import './stateEx.css'

export default class StateEx extends Component {
  constructor(props){
    super(props)
    this.state={
      count:0
    }
  }
  handleclick=()=>{
    this.setState({count:this.state.count+1})
  }
  handledecrement=()=>{
    if(this.state.count>0){
    this.setState({count:this.state.count-1})
    }
  }
  handlereset=()=>{
   this.setState({ count:0})
  }
  render() {
    return (
      <div id='container'>
        <div id='maincard'>
        <h1 id='heading'>STATE TASK USING CLASS COMPONENT</h1>
        <h1 id='count'>Count</h1>
        <h1 style={{fontSize:'70px', color:'goldenrod'}}>{this.state.count}</h1>
        <button onClick={this.handleclick} id='btn1'>+Increment</button><br/>
        <button onClick={this.handledecrement} id='btn2'>-Decrement</button><br/>
        <button onClick={this.handlereset} id='btn3'>Reset</button>
      </div>
      </div>
    )
  }
}