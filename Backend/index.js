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
// import express from 'express'
// const app=express()
// const person=[
// {
//     id:1,
//     name:'roopasri',
//     age:20
// },
// {
//     id:2,
//     name:'sri',
//     age:21
    
// }
// ]
// app.get('/persons',(req,res)=>{
//     res.json(person)
// })
// app.use(express.json())
// app.post('/CreateStudent',(req,res)=>{
//     const newPerson={
//         id: person.length+1,
//         name :req.body.name,
//         age :req.body.age
//     }
//     person.push(newPerson)
//     res.json(newPerson)
// })
// //find a name from the id 
// app.get('/persons/:id',(req,res)=>{
//     const id=Number(req.params.id)
//     const foundPerson=person.findIndex((p)=>p.id===id)
//     if(foundPerson){
//         res.json(person[foundPerson])
//     }
//     else{
//         res.status(404).json({message:'Person not found'})
//     }
// })
// //deleting a person from the list
// app.delete('/deleteuser/:id',(req,res)=>{
//     const id=Number(req.params.id)
//     const foundPerson=person.findIndex((p)=>p.id===id)
//     person.splice(foundPerson,1)
//     res.json({message:'Person deleted successfully'})
// })
// app.put('/updateuser/:id',(req,res)=>{
//     const id=Number(req.params.id)
//     const foundPerson=person.findIndex((p)=>p.id===id)
//     person[foundPerson].name=req.body.name //y person[foundPerson]is used means we are accessing the object at that index and then updating the name property of that object
//     // person.age=req.body.age
//     res.json({message:'Person updated successfully'})
// })
// app.listen(8080,()=>{
//     console.log('Server is running on port 8080')
// })



import express from 'express';

const app = express();
const PORT = 8080;

app.use(express.json());

const person = [
    { id: 1, name: "RENU", age: 20 },
    { id: 2, name: "SRI", age: 21 },
    { id: 3, name: "ROOPA", age: 22 },
    { id: 4, name: "Channa", age: 23 },
    { id: 5, name: "JOY", age: 24 }
];

// 1. Fetch all students
app.get('/students', (req, res) => {
    res.status(200).json({
        message: 'All students fetched successfully',
        students: person
    });
});

// 2. Fetch a student by ID
app.get('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    const foundPerson = person.findIndex(p => p.id === id);

    if (foundPerson !== -1) {
        res.status(200).json(person[foundPerson]);
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

// 3. Add a new student
app.post('/createStudent', (req, res) => {

    console.log("Request body:", req.body);

    if (!req.body) {
        return res.status(400).json({
            message: "Request body is missing"
        });
    }

    const { name, age } = req.body;

    if (!name || age === undefined) {
        return res.status(400).json({
            message: "Please provide name and age"
        });
    }

    const newPerson = {
        id: person.length + 1,
        name,
        age
    };

    person.push(newPerson);

    res.status(201).json({
        message: "Student created successfully",
        student: newPerson
    });
});
// 4. Update complete student details
app.put('/updateStudent/:id', (req, res) => {
    const id = Number(req.params.id);

    const foundPerson = person.findIndex(p => p.id === id);

    if (foundPerson === -1) {
        return res.status(404).json({
            message: 'Student not found'
        });
    }

    person[foundPerson].name = req.body.name;
    person[foundPerson].age = req.body.age;

    res.json({
        message: 'Student updated successfully',
        student: person[foundPerson]
    });
});

// 5. Update a particular field
app.patch('/updateStudent/:id', (req, res) => {
    const id = Number(req.params.id);

    const foundPerson = person.findIndex(p => p.id === id);

    if (foundPerson === -1) {
        return res.status(404).json({
            message: 'Student not found'
        });
    }

    if (req.body.name !== undefined) {
        person[foundPerson].name = req.body.name;
    }

    if (req.body.age !== undefined) {
        person[foundPerson].age = req.body.age;
    }

    res.json({
        message: 'Student updated successfully',
        student: person[foundPerson]
    });
});

// 6. Delete a student
app.delete('/deleteStudent/:id', (req, res) => {
    const id = Number(req.params.id);

    const foundPerson = person.findIndex(p => p.id === id);

    if (foundPerson === -1) {
        return res.status(404).json({
            message: 'Student not found'
        });
    }

    person.splice(foundPerson, 1);

    res.json({
        message: 'Student deleted successfully'
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
