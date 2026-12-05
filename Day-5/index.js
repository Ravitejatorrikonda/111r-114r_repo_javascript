/**
 * callbackhells:-
 * 
 * 
 */




function sum(val, callback) {
    setTimeout(() => {
        callback(val + 10)
    }, 2000);
}


function sub(val, callback) {
    setTimeout(() => {
        callback(val - 5)
    }, 1000);
}

function mul(val, callback) {
    setTimeout(() => {
        callback(val * 2)
    }, 1500);
}



function div(val, callback) {
    setTimeout(() => {
        callback(val / 2)
    }, 1000);
}

// sum(10, (sumres) => {
//     console.log(sumres)
// })

// sub(20, (subres) => {
//     console.log(subres)
// })

// mul(15, (mulres) => {
//     console.log(mulres)
// })

// div(30, (divres) => {
//     console.log(divres)
// })


// sum(10, (sumres) => {
//     console.log(sumres)
//     sub(sumres, (subres) => {
//         console.log(subres)
//         mul(subres, (mulres) => {
//             console.log(mulres)
//             div(mulres, (divres) => {
//                 console.log(divres)
//             })
//         })
//     })
// })

function order(callback) {
    console.log("Order placed")
}
function dispatch(callback) {
    console.log("Dispatch Success")
}
function shipping(callback) {
    console.log("Shipping")
}
function deliver(callback) {
    console.log("Delivered")
}
// order((orderres) => {
//     console.log(orderres);
// })
// dispatch((dispatchres) => {
//     console.log(dispatchres)
// })
// shipping((shpngres) => {
//     console.log(shpngres)
// })
// deliver((delres) => {
//     console.log(delres)
// })
// order((orderres) => {
//     console.log(orderres)
//     dispatch((dispatchres) => {
//         console.log(dispatchres)
//         shipping((shpngres) => {
//             console.log(shpngres)
//             deliver((delres) => {
//                 console.log(delres)
//             })
//         })
//     })
// })


/**
 * 
 * 
 * 
 * Promise:-
 * ------------
 * prmise is used to perform asynchronus operations,
 * 
 *let refvariable= new Promise(callback)
 * 
 * 
 * 
 * 
 */




// let promise1 = new Promise((resolve, reject) => {
//     resolve();
//     reject()
// })

// promise1.then(() => console.log("success"))
//     .catch(() => console.log("failuer"))



function print() {
    return new Promise((resolve, reject) => {
        resolve()
    })

}

print().then(() => console.log("success"))
.catch(() => console.log("failure"))