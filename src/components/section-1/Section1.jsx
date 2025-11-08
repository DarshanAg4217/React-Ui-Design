import MainContent from "./MainContent"
import NavBar from "./NavBar"


const Section1 = ({ user }) => {
    return (
        <div className="h-screen w-full ">
            <NavBar />
            <MainContent user={user} />
        </div>
    )
}

export default Section1
