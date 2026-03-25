import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/Quiz.css";

function QuizPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    fetchQuiz();
  }, []);

  const fetchQuiz = async () => {
    const res = await API.get(`quizzes/get_quiz.php?course_id=${courseId}`);
    setQuestions(res.data);
  };

  const handleOption = (option) => {
    setAnswers({ ...answers, [current]: option });
  };

  const next = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    }
  };

  const prev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const submitQuiz = () => {
    navigate("/result", {
      state: { questions, answers, courseId }
    });
  };

  if (questions.length === 0) return <p>Loading...</p>;

  const q = questions[current];

  return (
    <div className="quiz-page">
      
      <div className="quiz-header">
        <span>Question {current + 1} / {questions.length}</span>
      </div>
      
      <div className="quiz-question">
        {q.question}
      </div>
      
      <div className="quiz-options">
        {[q.option1, q.option2, q.option3, q.option4].map((opt, i) => (
          <div
            key={i}
            className={`quiz-option ${answers[current] === opt ? "active" : ""}`}
            onClick={() => handleOption(opt)}
          >
            {opt}
          </div>
        ))}
      </div>
    
      <div className="quiz-footer">
        <button onClick={prev} disabled={current === 0}>
          Previous
        </button>

        {current === questions.length - 1 ? (
          <button className="submit-btn" onClick={submitQuiz}>
            Submit
          </button>
        ) : (
          <button onClick={next}>
            Next
          </button>
        )}
      </div>

    </div>
  );
}

export default QuizPage;