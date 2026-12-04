/**
 * 
 * 
 * 
 */


function sum(val, callback) {
    callback(val + 10);
}
function sub(val, callback) {
    if (false) {
        callback(val - 5)
    } else {
        console.log("something went wrong")
    }
}
function mul(val, callback) {
    callback(val * 5)
}
function div(val, callback) {
    callback(val / 2);
}






// sum(10, (sumres) => {
//     console.log(sumres)
//     sub(sumres, (subres) => {
//         mul(subres, (mulres) => {
//             div(mulres, (divres) => {
//                 console.log(divres)
//             })
//         })
//     })
// })




















// sum(10, (sumres) => {
//     console.log(sumres + 10)
// });
// sub(20, (subres) => {
//     console.log(subres - 5)
// })
// mul(15, (mulres) => {
//     console.log(mulres * 5)
// })
// div(75, (divres) => {
//     console.log(divres / 2)
// })






function orderPlaced(callback) {
    callback("Order placed...")
}

function dispatch(callback) {
    callback("dispatch success....")
}

function shipping(callback) {
    callback("shipping success....")
}

function deliver(callback) {
    callback("Delivered success....")
}

orderPlaced((res1) => {
    console.log(res1)
    dispatch((res2) => {
        console.log(res2)
        shipping((res3) => {
            console.log(res3)
            deliver((res4) => {
                console.log(res4)
            })
        })
    })
})

















// orderPlaced((res) => {
//     console.log(res)
// })
// dispatch((res) => {
//     console.log(res)
// })


// shipping((res) => {
//     console.log(res)
// })

// deliver((res)=>{
//     console.log(res)
// })