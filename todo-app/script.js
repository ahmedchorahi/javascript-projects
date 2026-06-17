const inputBox = document.querySelector(".row input")
const listContainer = document.querySelector("#list-container")

// Add Enter key listener to input field
inputBox.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask()
    }
})

function addTask(){
    if(inputBox.value===""){
        alert("You must add something first!")
    }
    else{
        let li = document.createElement("li")
        li.innerHTML=inputBox.value
        listContainer.appendChild(li)
        let span = document.createElement("span")
        span.innerHTML="\u00d7"
        li.appendChild(span)
    }
    inputBox.value=""
    saveData()
}

listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked")
        saveData()
    }
    else if(e.target.tagName ==="SPAN"){
        e.target.parentElement.remove()
        saveData()
    }
}, false)

function saveData(){
    localStorage.setItem("data", listContainer.innerHTML)
}

function showTask(){
    listContainer.innerHTML=localStorage.getItem("data")
}

showTask()