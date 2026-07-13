// import React from 'react'

// const Card = (props) => {
//     // console.log(props.user)
//   return (
//     <div className="parent">
//     <div className='card'>
//         <img src={props.img} alt="" className="src" />
//         <h1>{props.user}, {props.age}   </h1>
//         <p>{props.d}</p>
//         <button>Read More</button>
//     </div>
    
//     </div>
//   )
// }

// export default Card

import React from 'react'
import { Bookmark } from 'lucide-react'

const Card = (props) => {
    // console.log(props.company)
  return (
    <div className="card">
                <div>
                <div className="top">
                    <img src={props.brandLogo} alt="" className="src" />
                    <button>Save  <Bookmark  size={16}/> </button>
                </div>
                <div className="center">
                    <h3>{props.company}<span> 5 days ago</span></h3>
                    <h1>{props.post}</h1>
                    <div className="tag">
                        <h4>{props.tag1}</h4>
                        <h4>{props.tag2}</h4>
                    </div>
                </div>
                <div className="bottom">
                    <div>
                    <h3>{props.pay}</h3>
                    <p>{props.location}</p>
                    </div>
                    <button>Apply Now</button>

                </div>
                </div>
            </div>
            
  )
}

export default Card