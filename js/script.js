// console.log("Hello, World!");
// var a=10
// // a=20
// var b=a
// a=10
// console.log(a);
// let a=10
// // let a=20
// // console.log(a);
// a=10
// console.log(typeof a);

//implict 
// a= 'hi'
// b=Number(a)
// console.log(typeof a);
// console.log(typeof a);
// console.log(1*'1')
// console.log(1=='1')
// console.log(1==='1')
// n=1
// while(n<=5)
// {
//     console.log(n);
//     n+=1
//}
 
// amstronng number
// let num=153
// let sum=0
// let temp=num
// while(temp>0)
// {
//     let rem=temp%10
//     sum+=rem**3
//     temp=Math.floor(temp/10)
// }
// console.log(sum);

// name='sachin'
// console.log (`Hello, ${name}!`) // this is the  right way to use template literals

// function add(a,b)
// {
//     console.log(`Sum is: ${a + b}`)
// }
// // add()
// function greet(name)
// {
//     console.log(`Hello, ${name}!`)
// }
// greet('Sachin')

// function greet(name='Guest')//default parameter
// {
//     console.log(`Hello, ${name}!`)
// }   
// greet() // Output: Hello, Guest!
// function greet(name='Guest')//default parameter
// {
//     console.log(`Hello, ${name}!`);
// }
// greet('Sachin') // Output: Hello, Sachin!


//global scope:
//   var x = 10;
//   function print()
//     { console.log(x); }
//   print(); // Output: 10

//block scope:
//  var x = 10;
//   function print() {
//     let x = 20;
//     console.log(x);
//   }
//   print(); // Output: 20

  //function  scope:
//   var x = 10;
//     function print() {
//         var x = 20;
//         console.log(x);
//     }
//     print(); // Output: 20

//arrow function
// const add = (a, b) => a + b;//a,b call back function 
// console.log(add(5, 3)); // Output: 8
//  //etrun statement can works more than one or more 1
// greet()//execution 
// function greet()
// {
//     console.log("hi");
// }

// let arr=[1,2,3]
// let sum=0;
// arr.forEach((res)=>
// {
//     sum+=res;
// })
// console.log(sum);
// console.log(arr);
// // console.log(res)//gives an reference error because res is used inside thte scope whichis called block scope

//reduce method

// let numbers = [10, 20, 30, 40, 50];

// const sum = arr => arr.reduce((a, b) => a + b, 0);//a is accumalator..b is a current value

// console.log(sum(numbers));



// function inner()
// {
//     let count = 0;
//     return function () 
//     {
//         count++;
//         return count;
//     }
// }
// const res = inner();
// console.log(res);//
// console.log(res());


//sorting concept
// arr=[3,2,5,4,9,1]
// let sortedArray=arr.sort((a,b)=>b-a)
// console.log(sortedArray)

// //String concept
// let str = "JavaScript";
// let count = 0;

// for (let i = 0; str[i] !== undefined; i++) {
//     count++;
// }

// console.log(count);

// let str = "HELLO";

// for (let char of str) {// char is alias name . it can be used inside fucntion
//     console.log(char);
// }

// let students=[
//     {name:"ROOPA",age:19},
//     {name:"RENU",age:19}
// ]
// for(let i in students)
// {
//     console.log(students[i].name);
//     console.log(students[i].age)
// }
 

// //example of shallow copy
// let student=
//     {
//         name:"ROOPA",age:19
//     }


// let newstd=[...student]
// newstd.name="GEETHA"
// console.log(newstd)
// console.log(student)