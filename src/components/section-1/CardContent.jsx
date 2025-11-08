import React from 'react'

const CardContent = ({ user, index }) => {

    return (

        <div className='w-80 relative flex shrink-0 bg-amber-500 overflow-hidden object-cover rounded-4xl  h-4/5 '>
            <img className='w-full h-full ' src={user.imgUrl} alt="" />
            <div className='absolute inset-0 p-12 flex flex-col justify-between gap-55 '>
                <div>
                    <button className="bg-white rounded-full px-4 py-2.5 text-sm">{index + 1}</button>
                </div>
                <div>
                    <p className='text-1xl mb-5 text-white'>{user.para}</p>
                    <button className='bg-blue-400  px-5 py-2 rounded-full '>{user.tags}</button>
                </div>

            </div>
        </div>
    )
}

export default CardContent
