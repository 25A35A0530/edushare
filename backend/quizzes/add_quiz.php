<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
include("../config/db.php");

$data = json_decode(file_get_contents("php://input"), true);

$course_id = $data['course_id'];
$question = $data['question'];
$opt1 = $data['option1'];
$opt2 = $data['option2'];
$opt3 = $data['option3'];
$opt4 = $data['option4'];
$answer = $data['answer'];

$stmt = $conn->prepare("INSERT INTO quizzes (course_id, question, option1, option2, option3, option4, answer) VALUES (?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("issssss", $course_id, $question, $opt1, $opt2, $opt3, $opt4, $answer);

if ($stmt->execute()) {
    echo json_encode([
        "message" => "Question added",
        "id" => $conn->insert_id   
    ]);
} else {
    echo json_encode(["message" => "Error"]);
}
?>