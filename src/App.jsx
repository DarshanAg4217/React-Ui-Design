import Section1 from "./components/section-1/Section1"
import Section2 from "./components/section-2/Section2"
const App = () => {
  const user = [
    {
      imgUrl: 'https://plus.unsplash.com/premium_photo-1661575201264-959798ecc47a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735',
      para: 'A professional worker always maintains discipline, focuses on quality work, and completes tasks responsibly every day.',
      tags: 'Satiesfied'
    },
    {
      imgUrl: 'https://plus.unsplash.com/premium_photo-1661575295837-f560cd8f228d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
      para: 'They value teamwork, respect deadlines, communicate effectively, and constantly improve skills to achieve better results.',
      tags: 'Underserverd'
    },
    {
      imgUrl: 'https://plus.unsplash.com/premium_photo-1661602218148-961ffdeddd5c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974',
      para: 'Honesty, dedication, and consistency make a professional worker successful in any field or organization.',
      tags: 'Underbanked'
    }
  ]



  return (
    <div>
      <Section1 user={user} />
      <Section2 />
    </div>
  )
}

export default App
