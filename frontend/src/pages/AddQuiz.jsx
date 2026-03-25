import React, { useState } from "react";
import API from "../services/api";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/AddQuiz.css";

function AddQuiz() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [question, setQuestion] = useState("");
  const [opt1, setOpt1] = useState("");
  const [opt2, setOpt2] = useState("");
  const [opt3, setOpt3] = useState("");
  const [opt4, setOpt4] = useState("");
  const [answer, setAnswer] = useState("");
  const [questions, setQuestions] = useState([]);

  const handleAdd = async () => {
    try {
      const res = await API.post("quizzes/add_quiz.php", {
        course_id: courseId,
        question,
        option1: opt1,
        option2: opt2,
        option3: opt3,
        option4: opt4,
        answer
      });

      alert(res.data.message);

      setQuestions([
        ...questions,
        { id: res.data.id, question, option1: opt1, option2: opt2, option3: opt3, option4: opt4, answer }
      ]);

      setQuestion(""); setOpt1(""); setOpt2(""); setOpt3(""); setOpt4(""); setAnswer("");

    } catch {
      alert("Error adding question");
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.post("quizzes/delete_quiz.php", { id });
      setQuestions(questions.filter(q => q.id !== id));
    } catch {
      alert("Error deleting");
    }
  };


  return (
    <div className="quiz-container">

      <div className="quiz-header">
        <h2>
          <span onClick={() => navigate(-1)} className="back-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </span>
          Create Quiz
        </h2>
      </div>
  
      <div className="quiz-form">

        <div className="form-group">
          <label>Question</label>
          <input value={question} onChange={(e) => setQuestion(e.target.value)} />
        </div>

        <div className="options-grid">
          <input placeholder="Option 1" value={opt1} onChange={(e) => setOpt1(e.target.value)} />
          <input placeholder="Option 2" value={opt2} onChange={(e) => setOpt2(e.target.value)} />
          <input placeholder="Option 3" value={opt3} onChange={(e) => setOpt3(e.target.value)} />
          <input placeholder="Option 4" value={opt4} onChange={(e) => setOpt4(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Correct Answer</label>
          <input value={answer} onChange={(e) => setAnswer(e.target.value)} />
        </div>

        <button className="add-btn" onClick={handleAdd}>
          Add Question
        </button>

      </div>


      <div className="quiz-list">
        {questions.length === 0 ? (
          <p>No questions added yet</p>
        ) : (
          questions.map((q, i) => (
            <div className="quiz-card" key={q.id}>
              <h4>Q{i + 1}. {q.question}</h4>
              <ul>
                <li>{q.option1}</li>
                <li>{q.option2}</li>
                <li>{q.option3}</li>
                <li>{q.option4}</li>
              </ul>
              <span className="answer">Answer: {q.answer}</span>
              <button onClick={() => handleDelete(q.id)}>Delete</button>
            </div>
          ))
        )}
      </div> <br></br>

      {questions.length > 0 && (
        <button onClick={() => navigate(-1)} className="finish-btn">
          Finish Quiz
        </button>
      )}

    </div>
  );
}

export default AddQuiz;