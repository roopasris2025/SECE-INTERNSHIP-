// import React,{useEffect,useState} from 'react'
//  const [loading, setLoading] = useState(true)
// const User = () => {
//  const[count,setCount]=useState(0)
//  const incrementCount=()=>{
//     setCount(count+1)
//  }
//  useEffect(()=>{
//     console.log('the use effect has been trigerred')
//  },[])
//     return (
//     <div>{count}
//     <button onClick={{incrementCount}}>Increment</button></div>
//   )
// }
 
// export default User
import React, { useState } from 'react'

const Users = () => {

    const [users, setUsers] = useState([])

    return (
        <div>
            <h1>Users</h1>
        </div>
    )
}

export default Users