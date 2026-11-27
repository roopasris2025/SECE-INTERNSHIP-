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


let count =0;
const t=setInterval(() => {
    count++
    console.log("This is interval");
    if(count==5)
    {
        clearInterval(t);
        console.log("The program has ended")
    }
}, 2000);


