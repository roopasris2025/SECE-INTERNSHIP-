// let p=document.querySelector('p')
// let btn=document.querySelector('button')
// btn.addEventListener('click',()=>{
//     p.textContent ="The button has been clicked"
   
   
//     document.body.style.background = 'pink';

//     btn.style.border = 'none';
//     btn.style.outline = 'none';
//     btn.style.background = 'red';
//     btn.style.color = 'pink';node 
//     btn.style.padding = '10px';
// })

// const timer=setTimeout(()=>{
//     console.log('This is set interval');
// })

// const time=setInterval(() => {
//     console.log("This is interval");
// }, 2000);


// let count =0;
// const t=setInterval(() => {
//     count++
//     console.log("This is interval");
//     if(count==5)
//     {
//         clearInterval(t);
//         console.log("The program has ended")
//     }
// }, 2000);


//promises
// let promise=new Promise((resolve,reject)=>{
// let success=true
//  if(success)
// {
//     resolve('promise resolved')

// }
// else{
//     rejected('promise rejected')
// }
// }
// )

// promise.then((data)=>
// {
//     console.log(data)
// }).catch((error)=>
// {
//     console.log(error)
// })

//promses utilit method

// let promise1 = new Promise((resolve, reject) => {
//     let success = true;

//     if (success) {
//         resolve("promise1 resolved");
//     } else {
//         reject("promise1 rejected");
//     }
// });

// let promise2 = new Promise((resolve, reject) => {
//     let success = false;

//     if (success) {
//         resolve("promise2 resolved");
//     } else {
//         reject("promise2 rejected");
//     }
// });

// let promise3 = new Promise((resolve, reject) => {
//     let success = true;

//     if (success) {
//         resolve("promise3 resolved");
//     } else {
//         reject("promise3 rejected");
//     }
// });

// let promise = Promise.all([promise1, promise2, promise3])//promise.allSettled, promise.race,promise.any 
//     .then((data) => {
//         console.log(data);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

//JavaScript Event Loop and Callback Queue
// console.log("This is first commit")
// let promise1 = new Promise((resolve, reject) => {
//     let success = true;

//     if (success) {
//         resolve("promise1 resolved");
//     } else {
//         reject("promise1 rejected");
//     }
// });
// promise1.then((data)=>
// {
//     console.log(data)
// }).catch((error)=>{
//     console.log(error)
// })

// let promise2 = new Promise((resolve, reject) => {
//     let success = true;

//    setTimeout(()=>{ 
//     if (success) {
//         resolve("promise2 resolved");
//     } else {
//         reject("promise2 rejected");
//     }
// },2000)
// });
// promise2 .then((data)=>
// {
//     console.log(data)
// })
// .catch((error)=>
// {
//     console.log(error)
// })
// setTimeout(()=>{
//     console.log("This is the first time out function")
// })
// let promise3 = new Promise((resolve, reject) => {
//     let success = true;

//     setTimeout(()=>
//     {
//     if (success) {
//         resolve("promise3 resolved");
//     } else {
//         reject("promise3 rejected");
//     }
// },1000)
// });

// promise3.then((data)=>
// {
//     console.log(data)
// }
// ).catch((error)=>
// {
//     console.log(error)

// })


//asynchoronous function

// console.log("the data has loaded");

// async function getUsers() {
//     try {
//         const response = await fetch(
//             "https://jsonplaceholder.typicode.com/users/1"
//         );

//         const data = await response.json();

//         console.log(data);
//     }
//     catch (error) {
//         console.log(error.message);
//     }
// }

// getUsers();
// console.log("The data is ended");


// //without using async
// console.log("the data has loaded");

// //  function getUsers() {
// //     try {
// //         const response =  fetch("https://jsonplaceholder.typicode.com/users/1");

// //         const data =  response.json();

// //         console.log(data);
// //     }
// //     catch (error) {
// //         console.log(error.message);
// //     }
// // }

// // getUsers();

// console.log("The data is ended");

// // browser storage
// localStorage.setItem('name','john')

// const user={
//     name:'Roopa',
//     age:19

// }
// localStorage.setItem('user',JSON.stringify(user))
// const savedUser=JSON.parse(localStorage.getItem('user'))
// console.log(savedUser.name)
