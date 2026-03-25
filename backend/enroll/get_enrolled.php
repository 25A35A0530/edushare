<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

include("../config/db.php");

$user_id = $_GET['user_id'];

$query = "
SELECT 
  courses.*, 
  enrollments.progress, 
  enrollments.completed
FROM courses
JOIN enrollments 
  ON courses.id = enrollments.course_id
WHERE enrollments.user_id = ?
";

$stmt = $conn->prepare($query);
$stmt->bind_param("i", $user_id);
$stmt->execute();

$result = $stmt->get_result();

$data = [];

while ($row = $result->fetch_assoc()) {

  if (!empty($row['image'])) {
    $row['image'] = "http://localhost/edushare/backend/" . $row['image'];
  }

  $data[] = $row;
}

echo json_encode($data);
?>