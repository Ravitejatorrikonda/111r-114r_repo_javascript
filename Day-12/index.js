/**
 * async and await:-
 * ----------------
 * to perform asynchronus operations
 * 
 */



// let promise1 = new Promise((res, rej) => {
//     rej("failure")
// })

// promise1.then(res => console.log(res)).catch(res => console.log(res))



// function print() {
//     return new Promise((res,rej)=>{
//         res("success")
//     })
// }

// print().then(res=>console.log(res))

// async function getData() {
//     return "javascript is awesome";
// }

// getData().then(res=>console.log(res))

// async function x() {
//     let res = await new Promise(res => res("success"));
//     console.log(res)

// }

// x();




// fetch("http://localhost:3000/products")
// .then(res=>res.json())
// .then(data=>console.log(data))




async function fetchData() {
    let res=await fetch("http://localhost:3000/products")
    let data=await res.json();
    data.forEach((ele) => {
        console.log(ele.name)
    });
}
fetchData();


