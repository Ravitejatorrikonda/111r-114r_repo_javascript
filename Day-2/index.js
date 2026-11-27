/**
 * GEC
 * v8 engine
 * 
 * functions:-
 * ------------
 * functions are reusable block code we can use any no of time, named functions can be hoisted
 * 
 * 
 * sy:-
 * ---
 * 
 * function defin:-
 * 
 * function funName([parameters]){
 * //statements
 * }
 * 
 * function calling
 * 
 * funName();
 * 
 * note:-
 * function defination is always stored in a function name.
 * 
 * 
 * callback functions:-
 * --------------------
 * 
 * 
 * function defination is passing as a argument to another funrtion calling, is known as a callback function
 * 
 * ->callback functions are used to perform a asynchronus operations.
 * 
 * 
 * anonymous functrion:-
 * -----------------------
 * a function without function name is known as a anonymous function
 * 
 * sy:-
 *      function (){
 * //statements
 * }
 * 
 * arrow function:-
 * ------------------
 * a function def without function keyword, fun name, and it is defined with the symbol of => is known as a arrow function
 * 
 * 
 */

function x(callback1, callback2) {
    console.log("x function")
    console.log(callback1(10))
    console.log(callback2(20))
}

x(
    (a) => "hello",

    (b) => "there"
)









