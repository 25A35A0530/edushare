<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

include("../config/db.php");

$course_id = $_GET['course_id'];

$stmt = $conn->prepare("SELECT * FROM courses WHERE id = ?");
$stmt->bind_param("i", $course_id);
$stmt->execute();
$result = $stmt->get_result();

$course = $result->fetch_assoc();

$course['pdf_url'] = $course['notes'];

$videos = [];
$stmt2 = $conn->prepare("SELECT video_link FROM course_videos WHERE course_id = ?");
$stmt2->bind_param("i", $course_id);
$stmt2->execute();
$result2 = $stmt2->get_result();

while ($row = $result2->fetch_assoc()) {
    $videos[] = $row['video_link'];
}

$course['videos'] = $videos;

echo json_encode($course);
?>