
import Home from "./components/Home/Home";
import Navbar from "./components/Navbar/Navbar";
import Count from "./components/Count/Count";
import ToDoList from"./components/ToDoList/Todo";
import Users from"./components/Users/User";
import HookForm from"./components/HookForm/Form";
import ZodForm from './components/NewForm/ZodForm'


// function App() {
//   return (
//     <>
//       {/* <Home />
//       <Navbar /> */}
//       {/* <Count /> */}
//       {/* <ToDoList/> */}
//       {/* <Users/> */}
//       <HookForm />
//     </>
//   );
// }import HookForm from "./components/HookForm/Form";

function App() {
  return (
    <div>
      {/* <HookForm /> */}
      <ZodForm />
    </div>
  );
}

export default App;

// export default App;
// function App() {
//   return (
//     <div className="min-h-screen bg-gray-900 flex items-center justify-center">
//       <h1 className="text-4xl font-bold text-white">
//         Hello Tailwind CSS!
//       </h1>
//     </div>
//   )
// }

// export default App



// import { useState } from 'react'
// import './App.css'

// function App() {

//   const [name, setName] = useState("")
//   const [email, setEmail] = useState("")
//   const [dept, setDept] = useState("")
//   const [gender, setGender] = useState("")

//   const handleSubmit = (e) => {
//     e.preventDefault()// prevents the default form submission behavior, which would cause a page reload

//     alert("Submitted Successfully!")
//   }

//   return (
//     <div className="container">
//       <h1>Student Registration Form</h1>

//       <form onSubmit={handleSubmit}>

//         <label>Name:</label>
//         <input
//           type="text"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           placeholder="Enter your name"
//           required
//         />

//         <label>Email:</label>
//         <input
//           type="email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           placeholder="Enter your email"
//           required
//         />

//         <label>Department:</label>
//         <select
//           value={dept}
//           onChange={(e) => setDept(e.target.value)}
//           required
//         >
//           <option value="">Select Department</option>
//           <option value="CSE">CSE</option>
//           <option value="IT">IT</option>
//           <option value="ECE">ECE</option>
//           <option value="AIML">AIML</option>
//         </select>

//         <label>Gender:</label>
//         <select
//           value={gender}
//           onChange={(e) => setGender(e.target.value)}
//           required
//         >
//           <option value="">Select Gender</option>
//           <option value="Male">Male</option>
//           <option value="Female">Female</option>
//           <option value="Others">Others</option>
//         </select>

//         <button type="submit">Register</button>

//       </form>
//     </div>
//   )
// }

// export default App
