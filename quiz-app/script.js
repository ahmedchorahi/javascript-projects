const questions = [
    {
        question: "Which is the largest animal in the world",
        answers: [
            { text: "shark", correct: false },
            { text: "blue wale", correct: true },
            { text: "elephant", correct: false },
            { text: "ant", correct: false }
        ]
    },
    {
        question: "Which is the medium animal in the class",
        answers: [
            { text: "shark", correct: false },
            { text: "shark", correct: false },
            { text: "shark", correct: true },
            { text: "shark", correct: false }
        ]
    },
    {
        question: "What is the code creater name",
        answers: [
            { text: "shark", correct: false },
            { text: "shark", correct: false },
            { text: "shark", correct: false },
            { text: "shark", correct: true }
        ]
    },
    {
        question: "What is your name",
        answers: [
            { text: "shark", correct: true },
            { text: "shark", correct: false },
            { text: "shark", correct: false },
            { text: "shark", correct: false }
        ]
    }
]

const questionElement = document.querySelector("#question")
const answerElement = document.querySelector("#answere-buttons")
const nextButton = document.querySelector("#next-btn")

let currentQuesitonIndex = 0
let score = 0

function startQuiz() {
    currentQuesitonIndex = 0
    score = 0
    nextButton.innerHTML = "Next"
    showQuestion()
}

function showQuestion() {
    resetState()
    let currentQuesiton = questions[currentQuesitonIndex]
    let questionNumber = currentQuesitonIndex + 1
    questionElement.innerHTML = questionNumber + ". " + currentQuesiton.question

    currentQuesiton.answers.forEach(answer => {
        const button = document.createElement("button")
        button.innerHTML = answer.text
        button.classList.add("btn")
        answerElement.appendChild(button)
        if (answer.correct) {
            button.dataset.correct = answer.correct
        }
        button.addEventListener("click", selectAnswer)
    })
}

function resetState() {
    nextButton.style.display = "none"
    while (answerElement.firstChild) {
        answerElement.removeChild(answerElement.firstChild)
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target
    const isCorrect = selectedBtn.dataset.correct === "true"
    if (isCorrect) {
        selectedBtn.classList.add("correct")
        score++
    }
    else {
        selectedBtn.classList.add("incorrect")
    }
    Array.from(answerElement.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct")
        }
        button.disabled = true
    })
    nextButton.style.display = "block"
}

function showScore(){
    resetState()
    questionElement.innerHTML=`You scored ${score} out of ${questions.length}! `
    nextButton.innerHTML= "Play Again"
    nextButton.style.display="block"
}

function handleNextButton(){
    currentQuesitonIndex++
     if (currentQuesitonIndex<questions.length) {
        showQuestion()
    }else{
        showScore()
    }
}

nextButton.addEventListener("click", ()=>{
    if (currentQuesitonIndex<questions.length) {
        handleNextButton()
    }else{
        startQuiz()
    }
})

startQuiz()
