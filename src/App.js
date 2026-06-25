import React, { useState } from 'react'
import Radio from "./components/Radio"
import Table from "./components/Table"
import "h8k-components"

const title = "Birthday Records"

function App() {

  let [button, setButton]=useState('');
  return (
    <div>
      <h8k-navbar header={title}></h8k-navbar>
      <Radio setButton={setButton}/>
      <Table setButton={setButton} button={button}/>
    </div>
  )
}

export default App
