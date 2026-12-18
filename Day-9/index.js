/**
 * 
 * HTTP Methods
 * GET POST PUT PATCH DELETE
 * 
 */


// fetch("http://localhost:8000/products")
//     .then(res => res.json())
//     .then(data => {
//         for (i = 0; i < data.length; i++) {
//             fetch(`http://localhost:8000/products/${data[i].id}`, { "method": "DELETE" })
//                 .then(res => {
//                     if (!res.ok) {
//                         console.log("Something went wrong")
//                     } else {
//                         console.log(res.status, res.statusText)
//                     }

//                 })
//         }
//     })




let data = [
    {
        id: "1",
        "name": "Ganesh"
    },
    {
        id: "2",
        "name": "mahesh"
    },
    {
        id: "3",
        "name": "suresh"
    },
    {
        id: "4",
        "name": "rajesh"
    },
    {
        id: "5",
        "name": "ramesh"
    },
]

const URL = "http://localhost:8000/products"

let options = {
    "method": "POST",
    "headers": {
        "Content-Type": "application/json"
    }

}

for (i = 0; i < data.length; i++) {
    let obj = data[i];
    options.body = JSON.stringify(obj)
    fetch(URL, options)
        .then(res => {
            if (!res.ok) {
                console.log("something went wrong")
            }
            console.log(res.ok, res.statusText)
        })
}