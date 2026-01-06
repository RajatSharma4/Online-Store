import React, { useState } from 'react'

const Profile = (props) => {
    const{name, address, email}= props
    const[count, setCount] = useState(0)
  return (
     <div style={{
                "border":"1px solid black"
            }}>
                <h1>Profile Function based component</h1>

                <h3>Name: {name}</h3>
                <h3>Address: {address}</h3>
                <h3>Email: {email}</h3>
                <h1>Count - {count}</h1>
                <button onClick={()=>{
                    setCount(count+1)
                }}>Increament</button>

            </div>
  )
}

export default Profile
