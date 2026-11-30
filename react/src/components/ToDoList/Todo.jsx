
import React, { useState } from 'react'

const Todo = () => {
    const [Todos,setTodos]=useState([
       {
        id:1,
       text: 'Learn HTML'},
       {id :2,
        text:'Learn CSS'
       },
       {id:3,
        text:'Learn Js'

       },
       {id:4,
        text:'Learn Js'
       },
       {id:5, 
         text:'Learn React.js'
       }
    ])

    const[input,setinput]=useState("")

    const addTodo=()=>{
        if(input.trim()==="")
            return

        const newTodo={
            id:Todos.length+1,
            text:input
        }

        setTodos([...Todos, newTodo])
        setinput("")

    }

    const deleteTodo =(id)=>{
        setTodos(Todos.filter((todo)=>todo.id!=id))
    }
    const deleteAll = () => {
    setTodos([])
}
  return (
    <div>
        <h2>Todo List</h2>

        <input type="text" value={input}
        onChange={(e)=>setinput(e.target.value)}/>

       <button onClick={addTodo}>Add Todo</button>
       <button onClick={deleteAll}>Delete All</button>

        {
            Todos.map((data)=>
            (<div key={data.id}>
                <p>{data.text}</p>

                <button onClick={()=>deleteTodo(data.id)}>Delete</button>
            </div>)
            )
        }
        </div>
  )
}

export default Todo
