import React from 'react'
import CardContent from './CardContent'

const RightContent = ({ user }) => {
    return (

        <div className='h-full flex gap-10 flex-smooth overflow-x-auto space-x-4 w-3/4 p-7 '>
            {user.map((item, index) => (
                <CardContent key={index} user={item} index={index} />
            ))}

        </div>
    )
}

export default RightContent
