import React from "react";
import { useState } from "react";
import questions from "./components/questions";

const App = () =>{
  const[currentQuestion, setCurrentQuestion] = useState(0);
  const[selectedAnswer, setSelectedAnswer] = useState(null);
  const[isAnswered, setIsAnswered] = useState(false);
  const[score, setScore] = useState(0);
  const[isFinished, setIsFinished] = useState(false);

  // Hanadle Answer Click

  const handleAnswerClick = (index)=>{
    if (isAnswered || isFinished) return;

    setSelectedAnswer(index);
    setIsAnswered(true);

    if (index === questions[currentQuestion].correctAnswer){
      setScore(score + 1);
    }
  };

  // Handle Next Click

  const handleNextClick = ()=>{
    if (currentQuestion < questions.length - 1){
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);

    }else {
      setIsFinished(true);
    }
  };

  // Handle Reset Button
  const handleReset = ()=>{
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };


  return (
    <>

    <div className="card-container">
      <div className="header">
        <h1>Codiarc Quiz App</h1>
        {!isFinished ? (
        <p>{currentQuestion + 1}:{questions[currentQuestion].question}</p>
        ):(
        <p>Quiz Finished! Your Score: {score}/{questions.length}</p>
      )
        }
        
      </div>

      {!isFinished && (
       <ul className="questions">
        {questions[currentQuestion].options.map((option, index) =>{
          let className = "";

          if(isAnswered){
            if (index === questions[currentQuestion].correctAnswer)
            {
              className = "correct";
            }else if (index === selectedAnswer){
              className = "incorrect"
            }
          }
          return (
            <li
            key = {index}
            className={className}
            onClick={() => handleAnswerClick(index)} 
            >
              {option}
              </li>
          );


        })}
      </ul>

      )}

      {!isFinished ? (
        currentQuestion === questions.length - 1 ? (
          <button onClick={handleNextClick}>Finish Quiz</button>

        ) : (
          <button onClick={handleNextClick}>Next Button</button>)

        ) : (
        <button onClick={handleReset}>Reset Quiz</button>
      )}
      

    </div>

    </>
  );
};

export default App