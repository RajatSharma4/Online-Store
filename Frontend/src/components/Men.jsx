import Accordian from './Accordian'
import React, { useState } from 'react'


const Men = () => {
    const [open, setOpen] = useState(0)

    return (
        <div className='mx-50 mt-10'>
            <h1 className='font-semibold mb-5 '>Filter Options</h1>
            {
                ["Brands", "Mens", "Gender", "Kids"].map((title, index) => (
                    //this is thew controlled component
                    <Accordian
                        key={index}
                        title={title}
                        open = {index === open ? true : false}
                        setOpen = {() => setOpen(index)}
                    />

                ))
            }

        </div>
    )
}

export default Men
