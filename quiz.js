const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which keyword is used to declare a constant variable in JavaScript?",
    answer: "const"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "mars"
  },
  {
    question: "What is 15 + 27?",
    answer: "42"
  },
  {
    question: "Which CSS property is used to change the text color of an element?",
    answer: "color"
  },
  {
    question: "Which method converts a string to lowercase in JavaScript?",
    answer: "tolowercase"
  }
];

function runQuiz() {
  let score = 0; 


  for (let i = 0; i < quizQuestions.length; i++) {
   
    const userAnswer = prompt(`Question ${i + 1}/${quizQuestions.length}:\n${quizQuestions[i].question}`);

    
    if (userAnswer === null) {
      alert(`Quiz cancelled! Your current score is ${score} out of ${quizQuestions.length}.`);
      return;
    }

    
    const formattedUserAnswer = userAnswer.toLowerCase().trim();
    const formattedCorrectAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (formattedUserAnswer === formattedCorrectAnswer) {
      alert("Correct!");
      score++;
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.`);
}


runQuiz();