import React from 'react'

function Radio(props) {
  return (
    <div className="layout-row align-items-center justify-content-center mt-75">
      <label className="pr-10">Sort By</label>
      <input type="radio" data-testid="name" name="key" onClick={()=>props.setButton('Name')}/>
      <label className="px-4">Name</label>
      <input type="radio" data-testid="age" name="key" onClick={()=>props.setButton('Age')}/>
      <label className="px-4">Age</label>
    </div>
  )
}

export default Radio
