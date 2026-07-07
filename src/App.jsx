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

import React from 'react'
import Card from './components/Card.jsx'
import User from './components/user.jsx'

const App = () => {
    const jobListings = [
  {
   
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/330px-Google_Favicon_2025.svg.png",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "UI/UX Designer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Duhabi, Nepal",
  },
  {
   
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.KzOFPzLnbMPTb4zlzxi8PgHaHa?cb=thfvnextfalcon4&rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Apple",
    datePosted: "5 days ago",
    post: "Product Designer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$72/hr",
    location: "Duhabi, Nepal",
  },
  {
   
    brandLogo: "/logos/meta.png",
    companyName: "Meta",
    datePosted: "1 day ago",
    post: "UX Researcher",
    tag1: "Part-time",
    tag2: "Junior Level",
    pay: "$42/hr",
    location: "Duhabi, Nepal",
  },
  {
   
    brandLogo: "/logos/amazon.png",
    companyName: "Amazon",
    datePosted: "4 days ago",
    post: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: "$48/hr",
    location: "Duhabi, Nepal",
  },
  {
   
    brandLogo: "/logos/netflix.png",
    companyName: "Netflix",
    datePosted: "3 days ago",
    post: "UI Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$78/hr",
    location: "Duhabi, Nepal",
  },
  {
   
    brandLogo: "/logos/microsoft.png",
    companyName: "Microsoft",
    datePosted: "6 days ago",
    post: "Visual Designer",
    tag1: "Part-time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Duhabi, Nepal",
  },
  {
   
    brandLogo: "/logos/nvidia.png",
    companyName: "NVIDIA",
    datePosted: "7 days ago",
    post: "Product Designer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$82/hr",
    location: "Duhabi, Nepal",
  },
  {
   
    brandLogo: "/logos/adobe.png",
    companyName: "Adobe",
    datePosted: "2 days ago",
    post: "UX Designer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: "$52/hr",
    location: "Duhabi, Nepal",
  },
  {
   
    brandLogo: "/logos/salesforce.png",
    companyName: "Salesforce",
    datePosted: "8 days ago",
    post: "Interaction Designer",
    tag1: "Part-time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "Duhabi, Nepal",
  },
  {
   
    brandLogo: "/logos/oracle.png",
    companyName: "Oracle",
    datePosted: "9 days ago",
    post: "UI Designer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: "$46/hr",
    location: "Duhabi, Nepal",
  },
];
console.log(jobListings)


   
  
    return (
        <div className="parent">
        {jobListings.map(function(elem,idx){
            console.log(idx)
          return
        <div key={idx}>
                      <Card  company={elem.companyName} post={elem.post} brandLogo={elem.brandLogo} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} datePosted={elem.datePosted} location={elem.location}/>

            </div>
          
        })}

        </div>


    )
}

export default App