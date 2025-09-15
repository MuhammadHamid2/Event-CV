function img(){
    document.getElementById("img").className=""
}
function detail(){
    document.getElementById("detail").className=""
}
function objec(){
    document.getElementById("objec").className=""
}
function Persnal(){
    document.getElementById("Persnal").className=""
}
function QUALIFICATION(){
    document.getElementById("QUALIFICATION").className=""
}
function EXPERIENCE(){
    document.getElementById("EXPERIENCE").className=""
}
function HOBBIES(){
    document.getElementById("HOBBIES").className=""
}
function LANGUAGES(){
    document.getElementById("LANGUAGES").className=""
}
//////////////////////////////////form//////////////////////////////////

function result() {
    var username = document.getElementById("name").value
    var userEmail = document.getElementById("email").value

    if (username === "" ) {
        alert("Enter your Name")
    }
    else if(userEmail === ""){
         alert("Enter your Email")
    }
    else{
        alert("Thanks For Submission")
    }
}
function Form(){
    document.getElementById("Form").className=""
}
