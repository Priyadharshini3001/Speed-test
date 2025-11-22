const sentences = {
    easy: [
        "Nature is beautiful and peaceful.",
        "Typing helps improve focus.",
        "Practice makes a person perfect."
    ],
    medium: [
        "Creativity flourishes when the mind is calm and curious.",
        "Discipline is choosing what you want most over what you want now.",
        "The quick brown fox jumps over the lazy dog."
    ],
    hard: [
        "Artificial intelligence is revolutionizing every modern industry worldwide.",
        "Consistency compounded over time leads to remarkable mastery.",
        "Understanding complex systems requires patience and deep thinking."
    ]
};

let startTime, originalText;

function startTest() {
    let level = document.getElementById("level").value;
    originalText = sentences[level][Math.floor(Math.random() * sentences[level].length)];

    document.getElementById("displayText").innerHTML = highlightText(originalText);
    document.getElementById("typingBox").disabled = false;
    document.getElementById("finishBtn").disabled = false;
    document.getElementById("typingBox").value = "";
    document.getElementById("typingBox").focus();

    startTime = new Date().getTime();
    moveProgressBar();
}

document.getElementById("typingBox").addEventListener("input", function (){
    const typed = this.value;
    document.getElementById("displayText").innerHTML = highlightText(originalText, typed);
});

function highlightText(full, typed = "") {
    let result = "";
    for (let i = 0; i < full.length; i++) {
        if (typed[i] == null) {
            result += `<span>${full[i]}</span>`;
        } else if (typed[i] === full[i]) {
            result += `<span style="color:#00ff9d;">${full[i]}</span>`;
        } else {
            result += `<span style="color:#ff006a;">${full[i]}</span>`;
        }
    }
    return result;
}

function moveProgressBar() {
    let bar = document.getElementById("progressBar");
    bar.style.width = "0%";

    let width = 0;
    let interval = setInterval(() => {
        if (width >= 100) clearInterval(interval);
        else width += 0.5;
        bar.style.width = width + "%";
    }, 50);
}

function finishTest() {
    const typed = document.getElementById("typingBox").value;
    let timeTaken = (new Date().getTime() - startTime) / 1000;
    let wordCount = typed.trim().split(" ").length;
    let wpm = Math.round((wordCount / timeTaken) * 60);

    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
        if (typed[i] === originalText[i]) correct++;
    }
    let accuracy = Math.round((correct / originalText.length) * 100);

    document.getElementById("stats").innerHTML =
        `<h3>WPM: ${wpm} | Accuracy: ${accuracy}%</h3>`;

    showPopup(wpm, accuracy);
}

// POPUP WITH LOTTIE ANIMATION

function showPopup(wpm, accuracy) {
    let popupText = "";

    if (wpm < 20) popupText = "Keep Practicing! You can improve! 💪";
    else if (wpm < 40) popupText = "Good! You're getting better! ⚡";
    else if (wpm < 60) popupText = "Great Speed! Keep going! 🚀";
    else popupText = "Outstanding Speed! You're a typing pro! 👑🔥";

    document.getElementById("popupText").innerText = popupText;

    let animation = lottie.loadAnimation({
        container: document.getElementById("lottieAnim"),
        renderer: "svg",
        loop: true,
        autoplay: true,
        path: "https://assets10.lottiefiles.com/packages/lf20_q5pk6p1k.json"
    });

    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

