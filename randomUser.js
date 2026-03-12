let username = "user" + Math.floor(Math.random() * 10000)
console.log(username)

let username1 = "user" + Date.now()
console.log(username1)

let last4Digits = Date.now().toString().slice(-4)
let username2 = "user" + last4Digits
console.log(username2)

let last4Digits1 = Date.now() % 10000
let username3 = "user" + last4Digits1
console.log(username3)

console.log(Date.now())




