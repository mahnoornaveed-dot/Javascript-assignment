let type = prompt("What do you want to do? (add / subtract / multiply / divide)")
let first = Number(prompt("Enter First Number"))
let second = Number(prompt("Enter Second Number"))

if(type == "add" && "Add"){
   alert(`The Addition of ${first} and ${second} is ${first + second} `)
}
else if(type == "subtract" && "Subtract"){
    alert(`The Subtracts of ${first} and ${second} is ${first - second} `)
}
else if(type == "multiply" && "Multiply"){
    alert(`The Multiplication of ${first} and ${second} is ${first * second} `)
}
else if(type == "divide" && "Divide"){
    alert(`The Division of ${first} and ${second} is ${first / second} `)
}
else{
    alert("Select correct Operants")
}


