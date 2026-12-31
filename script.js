let numhome = 0
let numguest = 0
let numfoulhome = 0
let numfoulguest = 0

let scorehomeEl = document.getElementById("scorehome")
let scoreguestEl = document.getElementById("scoreguest")
let foulhomeEl = document.getElementById("foulhome")
let foulguestEl = document.getElementById("foulguest")

let homeEl = document.getElementById("home")
let guestEl = document.getElementById("guest")

function add1h(){
    numhome += 1
    scorehomeEl.textContent = `Score: ${numhome}`
}

function add2h(){
    numhome += 2
    scorehomeEl.textContent = `Score: ${numhome}`
}

function add3h(){
    numhome += 3
    scorehomeEl.textContent = `Score: ${numhome}`
}

function add1g(){
    numguest += 1
    scoreguestEl.textContent = `Score: ${numguest}`
}

function add2g(){
    numguest += 2
    scoreguestEl.textContent = `Score: ${numguest}`
}

function add3g(){
    numguest += 3
    scoreguestEl.textContent = `Score: ${numguest}`
}

function foulh(){
    numfoulhome += 1
    foulhomeEl.textContent = `Foul: ${numfoulhome}`
}

function foulg(){
    numfoulguest += 1
    foulguestEl.textContent = `Foul: ${numfoulguest}`
}

if (numhome > numguest){
    homeEl.style.color = "gold"
}
else{
    guestEl.style.color = "gold"
}

function newgame(){
    numhome = 0
    numguest = 0
    numfoulhome = 0
    numfoulguest = 0

    scorehomeEl.textContent = `Score: ${numhome}`
    scoreguestEl.textContent = `Score: ${numguest}`

    foulhomeEl.textContent = `Foul: ${numfoulhome}`
    foulguestEl.textContent = `Foul: ${numfoulguest}`

    homeEl.style.textDecoration = "none"
    guestEl.style.textDecoration = "none"
}