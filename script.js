// var h1 = document.createElement('h1')
// h1.innerHTML = 'Hello from Js'
// document.body.appendChild(h1)

// console.log(a) //we can't access directly ... We have to do import export
import a from './app.js'  // This is from the default export
console.log(a)
import {b} from './app.js'  // When we do export by name then we use the same name in the curly braces
console.log(b)