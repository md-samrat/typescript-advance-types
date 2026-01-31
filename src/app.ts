// any type

let randomValue:any = "Hello";

randomValue = 10

randomValue = true

// unknown type
let value:unknown = "world";

if(typeof value === 'string'){
    console.log(value.toLocaleUpperCase())
}

// void
function logMessage() : void{
    console.log('User Logged In Successfully')
}

logMessage()

// null
let noValue:null = null
console.log(noValue)

// undefine
let notAssigned:undefined = undefined
console.log(notAssigned)