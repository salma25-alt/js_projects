const quizData = [
    {
        question: "What does HTML stand for?",
        a: "Hyper Text Markup Language",
        b: "High Text Machine Language",
        c: "Hyper Tool Multi Language",
        d: "None of these",
        correct: "a"
    },
    {
        question: "Which language is used for styling web pages?",
        a: "HTML",
        b: "CSS",
        c: "Java",
        d: "Python",
        correct: "b"
    },
    {
        question: "Which language is used for logic?",
        a: "HTML",
        b: "CSS",
        c: "JavaScript",
        d: "SQL",
        correct: "c"
    },

];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const option1 = document.getElementById("option1");
const option2 = document.getElementById("option2");
const option3 = document.getElementById("option3");
const option4 = document.getElementById("option4");
const answers = document.querySelectorAll(".answer");

function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.innerText = q.question;
    option1.innerText = q.a;
    option2.innerText = q.b;
    option3.innerText = q.c;
    option4.innerText = q.d;
}

function getSelectedAnswer() {
    let selected;
    answers.forEach(ans => {
        if (ans.checked) selected = ans.id;
    });
    return selected;
}



document.getElementById("submit").addEventListener("click", () => {

    const selected = getSelectedAnswer();
    if (!selected) {
        alert("Please select an option");
        return;
    }

    const correct = quizData[currentQuestion].correct;

    if (correct === "a") option1.classList.add("correct");
    if (correct === "b") option2.classList.add("correct");
    if (correct === "c") option3.classList.add("correct");
    if (correct === "d") option4.classList.add("correct");

    if (selected !== correct) {
        if (selected === "a") option1.classList.add("wrong");
        if (selected === "b") option2.classList.add("wrong");
        if (selected === "c") option3.classList.add("wrong");
        if (selected === "d") option4.classList.add("wrong");
    } else {
        score++;
    }

    setTimeout(() => {
        clearColors();
        deselect();
        currentQuestion++;

        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            document.querySelector(".quiz").classList.add("hidden");
            document.getElementById("resultBox").classList.remove("hidden");
            document.getElementById("resultText").innerText =
                `You scored ${score} out of ${quizData.length}`;
        }
    }, 1000);
});



function clearColors() {
    option1.classList.remove("correct", "wrong");
    option2.classList.remove("correct", "wrong");
    option3.classList.remove("correct", "wrong");
    option4.classList.remove("correct", "wrong");
}

function deselect() {
    answers.forEach(ans => ans.checked = false);
}

document.getElementById("restart").addEventListener("click", () => {
    location.reload();
});

loadQuestion();
