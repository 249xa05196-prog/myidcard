
let questions = [];

function addQuestion() {
    let index = questions.length;

    let html = `
        <div class="question">
            <h3>Question ${index + 1}</h3>

            <input type="text" id="q${index}"
                placeholder="Enter your question">

            <input type="text" id="o${index}0"
                placeholder="Option 1">

            <input type="text" id="o${index}1"
                placeholder="Option 2">

            <input type="text" id="o${index}2"
                placeholder="Option 3">

            <input type="text" id="o${index}3"
                placeholder="Option 4">

            <select id="a${index}">
                <option value="">Select Correct Answer</option>
                <option value="0">Option 1</option>
                <option value="1">Option 2</option>
                <option value="2">Option 3</option>
                <option value="3">Option 4</option>
            </select>
        </div>
    `;

    document.getElementById("questionList").innerHTML += html;
    questions.push(index);
}

function generateLink() {
    let title = document.getElementById("quizTitle").value.trim();

    if (title === "" || questions.length === 0) {
        alert("Enter quiz title and add questions!");
        return;
    }

    let quiz = [];

    for (let i of questions) {
        let question = document.getElementById("q" + i).value.trim();
        let options = [];

        for (let j = 0; j < 4; j++) {
            options.push(
                document.getElementById("o" + i + j).value.trim()
            );
        }

        let answer = document.getElementById("a" + i).value;

        if (question === "" || options.some(o => o === "") || answer === "") {
            alert("Please complete Question " + (i + 1));
            return;
        }

        quiz.push({
            question: question,
            options: options,
            answer: Number(answer)
        });
    }

    let data = btoa(encodeURIComponent(JSON.stringify({
        title: title,
        questions: quiz
    })));

    let link = location.href.split("?")[0] + "?quiz=" + data;

    document.getElementById("quizLink").value = link;
    document.getElementById("linkBox").classList.remove("hidden");
}

function copyLink() {
    let link = document.getElementById("quizLink");

    navigator.clipboard.writeText(link.value)
        .then(() => alert("Quiz link copied!"))
        .catch(() => {
            link.select();
            document.execCommand("copy");
            alert("Quiz link copied!");
        });
}

function loadQuiz() {
    let params = new URLSearchParams(location.search);
    let data = params.get("quiz");

    if (!data) return;

    try {
        let quiz = JSON.parse(decodeURIComponent(atob(data)));

        if (!quiz.title || !Array.isArray(quiz.questions) ||
            quiz.questions.length === 0) {
            throw new Error("Invalid quiz");
        }

        document.getElementById("creator").classList.add("hidden");
        document.getElementById("quizPage").classList.remove("hidden");

        document.getElementById("displayTitle").textContent = quiz.title;

        let html = "";

        quiz.questions.forEach((q, i) => {
            html += `<div class="question">
                <h3>${i + 1}. ${escapeHTML(q.question)}</h3>`;

            q.options.forEach((option, j) => {
                html += `
                    <label>
                        <input type="radio" name="answer${i}" value="${j}">
                        ${escapeHTML(option)}
                    </label>
                `;
            });

            html += "</div>";
        });

        document.getElementById("quizQuestions").innerHTML = html;

        window.currentQuiz = quiz;

    } catch (error) {
        alert("Invalid quiz link!");
    }
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function submitQuiz() {
    let quiz = window.currentQuiz;
    let score = 0;

    quiz.questions.forEach((q, i) => {
        let selected = document.querySelector(
            `input[name="answer${i}"]:checked`
        );

        if (selected && Number(selected.value) === q.answer) {
            score++;
        }
    });

    let percentage = (score / quiz.questions.length) * 100;

    document.getElementById("quizPage").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("marks").textContent =
        `Your Score: ${score}/${quiz.questions.length}`;

    document.getElementById("percentage").textContent =
        `Percentage: ${percentage}%`;
}

addQuestion();
loadQuiz();
