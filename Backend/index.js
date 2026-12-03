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
import express from 'express'
const app=express()
app.use(express.json())
app.post('/student',(req,res)=>{
    const name=req.body.name
    res.send(`the name which you have entered is ${name}`)
})
app.listen(8080,()=>{
    console.log('Server is running on port 8080')
})