import React from 'react'
import CompoB from './CompoB'

const CompoA = () => {

    // const user = {
    //     name: "Rajat Sharma",
    //     email: "rajat@gmail.com"
    // }

  return (
    <div className='max-w-5xl mx-auto'>
      <h1>Compo A</h1>
      <CompoB />
    </div>
  )
}

export default CompoA
