// AI Mock Interview Questions

const mockQuestions = [
    "Explain the difference between var, let and const.",
    "What is a REST API?",
    "What is Event Delegation in JavaScript?",
    "Explain the difference between HTML and HTML5.",
    "What is CSS Flexbox?",
    "What is the DOM in JavaScript?",
    "Explain asynchronous programming.",
    "What are JavaScript promises?"
];


// HR Questions

const hrQuestions = [
    "Tell me about yourself.",
    "Why should we hire you?",
    "What are your strengths and weaknesses?",
    "Where do you see yourself in 5 years?",
    "Describe a difficult situation and how you handled it.",
    "Why do you want to work with our company?"
];


// Variables

let mockScore = 0;
let hrScore = 0;
let totalQuestions = 0;


// Mock Interview Function

function nextQuestion(){

    let random = Math.floor(
        Math.random() * mockQuestions.length
    );

    document.getElementById("question")
    .innerHTML = mockQuestions[random];

    totalQuestions++;

    mockScore += 10;

    saveProgress();

}


// HR Function

function nextHR(){

    let random = Math.floor(
        Math.random() * hrQuestions.length
    );


    document.getElementById("hrQuestion")
    .innerHTML = hrQuestions[random];

    hrScore += 10;

    saveProgress();

}


// Start Button

document.getElementById("startBtn")
.addEventListener("click", function(){

    alert(
        "🤖 AI Interview Assistant Activated!\n\nLet's start your preparation."
    );

    window.scrollTo({
        top: 700,
        behavior: "smooth"
    });

});


// Timer

let seconds = 0;


setInterval(function(){

    seconds++;

    console.log(
        "Interview Time: " + seconds + " seconds"
    );

},1000);



// Save Data in LocalStorage

function saveProgress(){

    let data = {

        mockInterviewScore: mockScore,

        hrInterviewScore: hrScore,

        completedQuestions: totalQuestions,

        timeSpent: seconds

    };


    localStorage.setItem(
        "AIInterviewProgress",
        JSON.stringify(data)
    );


    updatePerformance();

}


// Performance Update

function updatePerformance(){

    let data = JSON.parse(
        localStorage.getItem("AIInterviewProgress")
    );


    if(data){

        console.log(
            "Progress Saved:",
            data
        );

    }

}



// Load Previous Progress

window.onload = function(){

    let data = JSON.parse(
        localStorage.getItem("AIInterviewProgress")
    );


    if(data){

        mockScore = data.mockInterviewScore;

        hrScore = data.hrInterviewScore;

        totalQuestions = data.completedQuestions;

        seconds = data.timeSpent;


        console.log(
            "Previous Progress Loaded",
            data
        );

    }

};
