<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

include("../config/db.php");

$data = json_decode(file_get_contents("php://input"), true);

$user_id = $data['user_id'];
$course_id = $data['course_id'];
$progress = $data['progress'];

$completed = ($progress == 100) ? 1 : 0;

$conn->query("
  UPDATE enrollments 
  SET progress='$progress', completed='$completed'
  WHERE user_id='$user_id' AND course_id='$course_id'
");

echo json_encode(["message" => "Progress updated"]);
?>