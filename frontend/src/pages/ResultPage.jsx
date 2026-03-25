import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Doughnut } from "react-chartjs-2";
import API from "../services/api";
import "../styles/Dashboard.css";
import "../styles/Result.css";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const { questions, answers, courseId } = location.state;
  const user_id = localStorage.getItem("user_id");

  let score = 0;
  questions.forEach((q, index) => {
    if (answers[index] === q.answer) {
      score++;
    }
  });

  const percentage = Math.round((score / questions.length) * 100);

  const finishCourse = async () => {
    await API.post("enroll/update_progress.php", {
      user_id,
      course_id: courseId,
      progress: 100
    });
    navigate("/dashboard");
  };

  const data = {
    labels: ["Correct", "Incorrect"],
    datasets: [
      {
        data: [score, questions.length - score],
        backgroundColor: ["#4e73df", "#e0e0e0"],
        borderWidth: 2,
        cutout: "70%",
      },
    ],
  };

  const options = {
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
  };

  return (
    <div className="dash-container">
      <div className="dash-main">
        <div className="dash-topbar">
          <h2>Result</h2>
        </div>

        <div className="result-card-magic">
          <h3>Congratulations!</h3>

          <div className="chart-container">
            <Doughnut data={data} options={options} />
            <div className="score-circle">
              {percentage}%
            </div>
          </div>

          <h2>
            {score} / {questions.length} Correct
          </h2>

          <button onClick={finishCourse} className="magic-btn">
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResultPage;