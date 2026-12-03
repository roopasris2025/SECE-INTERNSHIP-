// import os from 'os'
// console.log(os.platform())
import fs from 'fs'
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
fs.readFile('today.txt','utf-8',(err,data)=>{
    if(err){
        console.log(err)
    }
    else{
        console.log(data)
        console.log('File is read successfully')
    }
})
//delete file
fs.unlink('today.txt',(err)=>{
    if(err){
        console.log(err)
    }
    else{
        console.log('File is deleted successfully')
    }
})
fs.unlink('n.txt',(err)=>{
    if(err){
        console.log(err)
    }
    else{
        console.log('File is deleted successfully')
    }
})

