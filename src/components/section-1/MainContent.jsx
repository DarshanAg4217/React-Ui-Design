import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightContent from './RightContent'
import LeftContent from './LeftContent'
const MainContent = ({ user }) => {
    return (
        <div>
            <div className="w-full h-screen flex   gap-10  ">
                <LeftContent />
                <RightContent user={user} />

            </div>

        </div>
    )
}

export default MainContent
