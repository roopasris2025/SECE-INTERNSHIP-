// import os from 'os'
// console.log(os.platform())
// import fs from 'fs'
// fs.writeFileSync('demo.txt','HelloWorld')

//exisit a file or not.
// if(fs.existsSync('demo.txt')) {
//     console.log('File exisit')
// }
// else
// {
//     console.log("File not exisits")
// }


//append data to file
// fs.appendFileSync('demo.txt','\nHelloWorld2')

// //read data from file
// const data=fs.readFileSync('demo.txt','utf-8')
// console.log(data)


// //rename file
// fs.renameSync('demo.txt','today.txt')


// read file in asynchronous way
// fs.readFile('today.txt','utf-8',(err,data)=>{
    // if(err){
    //     console.log(err)
    // }
    // else{
    //     console.log(data)
    //     console.log('File is read successfully')
    // }
// })
//delete file
// fs.unlink('today.txt',(err)=>{
//     if(err){
//         console.log(err)
//     }
//     else{
//         console.log('File is deleted successfully')
//     }
// })
// fs.unlink('n.txt',(err)=>{
//     if(err){
//         console.log(err)
//     }
//     else{
//         console.log('File is deleted successfully')
//     }
// })


//node server js
// import http from 'http'
// const server=http.createServer((req,res)=>{
//     res.end('Hello world, this is my first server')
// })
// server.listen(8080,()=>{
//     console.log('Server is running on port 8080')
// }) 


//express js

// import express from 'express'
// const app=express()

// app.get('/',(req,res)=>{
//     res.send('this is main page')
// })
// app.get('/about',(req,res)=>{
//     res.send('this is about page')
// })
// app.get('/contact',(req,res)=>{
//     res.send('this is contact page')
// })      
// app.get('/help',(req,res)=>{
//     res.send('this is help page')
// })
// app.get('/services',(req,res)=>{
//     res.send('this is services page')
// })
// app.listen(8080,()=>{
//     console.log('Server is running on port 8080')
// })
// import express from 'express'
// const app=express()
// app.get('/search',(req,res)=>{
//     const name=req.query.name
//     res.send('the name which you have searched is ${name}')
// })
// app.get('/id',(req,res)=>{
//     const id=req.query.id
//     res.send('the id which you have searched is ${id}')
// })
// app.listen(8080,()=>{
//     console.log('Server is running on port 8080')
// })
// import express from 'express'
// const app=express()
// app.use(express.json())
// app.post('/student',(req,res)=>{
//     const name=req.body.name
//     res.send(`the name which you have entered is ${name}`)
// })
// app.listen(8080,()=>{
//     console.log('Server is running on port 8080')
// })
import express from 'express'
const app=express()
const person=[
{
    id:1,
    name:'roopasri',
    age:20
},
{
    id:2,
    name:'sri',
    age:21
    
}
]
app.get('/persons',(req,res)=>{
    res.json(person)
})
app.use(express.json())
app.post('/CreateStudent',(req,res)=>{
    const newPerson={
        id: person.length+1,
        name :req.body.name,
        age :req.body.age
    }
    person.push(newPerson)
    res.json(newPerson)
})
//find a name from the id 
app.get('/persons/:id',(req,res)=>{
    const id=Number(req.params.id)
    const foundPerson=person.findIndex((p)=>p.id===id)
    if(foundPerson){
        res.json(person[foundPerson])
    }
    else{
        res.status(404).json({message:'Person not found'})
    }
})
//deleting a person from the list
app.delete('/deleteuser/:id',(req,res)=>{
    const id=Number(req.params.id)
    const foundPerson=person.findIndex((p)=>p.id===id)
    person.splice(foundPerson,1)
    res.json({message:'Person deleted successfully'})
})
app.put('/updateuser/:id',(req,res)=>{
    const id=Number(req.params.id)
    const foundPerson=person.findIndex((p)=>p.id===id)
    person[foundPerson].name=req.body.name
    // person.age=req.body.age
    res.json({message:'Person updated successfully'})
})
app.listen(8080,()=>{
    console.log('Server is running on port 8080')
})

