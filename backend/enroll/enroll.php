<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

include("../config/db.php");

$data = json_decode(file_get_contents("php://input"), true);

$user_id = $data['user_id'];
$course_id = $data['course_id'];

$check = $conn->query("SELECT * FROM enrollments WHERE user_id='$user_id' AND course_id='$course_id'");

if ($check->num_rows > 0) {
    echo json_encode(["message" => "Already enrolled"]);
    exit();
}

$conn->query("INSERT INTO enrollments (user_id, course_id) VALUES ('$user_id', '$course_id')");

echo json_encode(["message" => "Enrolled successfully"]);
?>