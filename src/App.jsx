// // function luna(){
// //   return "hello"

// // }
// // export default luna
// // import React from 'react'
// // const App = () => {
// //   return (

// //     <>
// //     <div id='parent'>
// //       <h1 id='chacha'>hello</h1>
// //       <h2 id='chacha'>hello</h2>
// //     </div>
// //     <div id='parent2'>

// //     </div> 
// //     </>
// //   )
// // }
// // export default App

// import React from 'react'
// import Card from './components/Card.jsx'
// // import Navbar from './components/Navbar.jsx'
// const App = () => {
//   return (
//     <div className='parent'>

//         <Card  user="Dipesh Basnet" age={25} d="I love coding and playing football." img="https://images.unsplash.com/photo-1649389763718-dec6aebee8d5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cG9ydHJlYWl0fGVufDB8fDB8fHww" />
//         <Card  user="John Doe" age={30} d="I am a software engineer." img="https://plus.unsplash.com/premium_photo-1671656333771-9bdd55ce11a2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
//         <Card  user="Jane Smith" age={28} d="I enjoy reading books and hiking." img="https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D" />
//         <Card  user="Bob Johnson" age={35} d="I am a graphic designer." img="https://plus.unsplash.com/premium_photo-1671656333771-9bdd55ce11a2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
//         <Card  user="Alice Williams" age={22} d="I love painting and photography." img="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D" />
//         <Card  user="Charlie Brown" age={27} d="My hobbies are playing football and coding" img="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D" />
//     </div>
//   )
// }

// export default App
import { Bookmark } from 'lucide-react'
import React from 'react'

const App = () => {
    return (
        <div className="parent">
            <div className="card">
                <div>
                <div className="top">
                    <img src="https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D" alt="" className="src" />
                    <button>Save  <Bookmark  size={16}/> </button>
                </div>
                <div className="center">
                    <h3> Amazon<span> 5 days ago</span></h3>
                    <h1>Senior UI/UX Designer</h1>
                    <div className="tag">
                        <h4>Part-time</h4>
                        <h4>Senior level</h4>
                    </div>
                </div>
                <div className="bottom">
                    <div>
                    <h3>$120/hr</h3>
                    <p>Mumbai,India</p>
                    </div>
                    <button>Apply Now</button>

                </div>
                </div>
            </div>
        </div>


    )
}

export default App