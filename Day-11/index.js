/**
 * 
 * foreach,map,filter,reduce,reduceright,find,some
 * 
 * foreach:-
 * 
 * 
 */


// let arr = [1, 2, 3, 4, 5, undefined, , undefined, "html"]

// arr.forEach((ele)=>console.log(ele))

// for (i = 0; i < arr.length; i++) {
//     console.log(arr[i])
// }


// let arr = ["html", "css", "js"]

// let newarr = [];

// arr.forEach((ele,index) =>console.log())

// console.log(newarr)











// for (i = 0; i < arr.length; i++) {
//     newarr.push(arr[i].toUpperCase())
// }
// console.log(newarr)



// let arr = [1, 2, 4, 5, 6]

// let newarr=arr.filter((ele)=>ele%2==0)
// console.log(newarr)








//o/p:-   [1,4,16,25,36]

// let newarr=arr.map((ele,index,ar)=>console.log(ar))
// console.log(newarr)






// let newarr = [];
// arr.forEach((ele)=>newarr.push(ele*ele))
// console.log(newarr)





// for (i = 0; i < arr.length; i++) {
//     newarr.push(arr[i] ** 2)
// }
// console.log(newarr)



// let arr=[{"name":"sandesh"},{"name":"sudesh"},{"name":"ramesh"}]

// arr.forEach((ele)=>console.log(ele.name))




const URL = "http://localhost:3000/products"

fetch(URL).then(res => res.json())
    .then(data => {
        data.forEach((ele, index) => {
            console.log(ele.id)
        });
    })