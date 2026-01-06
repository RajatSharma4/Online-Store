import React, { useState } from 'react'
import ListItms from './ListItms'

const Accordian = ({ title, open, setOpen }) => {


    const showItemList = () => {
        setOpen()
    }

    return (
        <div className='my-1 shadow-md border border-gray-200  w-64 rounded'>
            <div className='flex justify-between  px-4 py-2'>
                <h1 className=''>{title}</h1>
                <button onClick={showItemList} className='bg-black text-white px-5 rounded-md'>Show</button>
            </div>
            {
                open && <ListItms />
            }
        </div>
    )
}

export default Accordian
