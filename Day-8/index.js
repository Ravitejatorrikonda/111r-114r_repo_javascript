/**
 * 
 * 
 * GET,POST,PUT,PATCH,DELETE
 * 
 * 
 */



// let options = {
//     "method": "GET"
// }

// fetch(URL, options).then((res) => res.json())
//     .then(data => console.log(data))




//DELETE
// let options = {
//     "method": "DELETE"
// }


// fetch(URL, options).then((res) => {
//     console.log(res.status, res.statusText)
// })


















//POST

// let options = {
//     "method": "POST",
//     "headers": {
//         "Content-Type": "application/json"
//     },
//     "body": JSON.stringify(

//         {
//             "id": "4",
//             "name": "Monkey"
//         }
//     )
// }


// fetch(URL, options).then(res => {
//     console.log(res.status, res.statusText)
// })





const URL = "http://localhost:3000/products/4"
let options = {
    "method": "PATCH",
    "headers": {
        "Content-Type": "application/json"
    },
    "body": JSON.stringify(
        {
            "name": "soap"
        }
    )
}

fetch(URL, options).then(res => {
    console.log(res.status, res.statusText)
})