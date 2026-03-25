<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

include("../config/db.php");

$uploadDir = "../uploads/";
if (!is_dir($uploadDir)) mkdir($uploadDir, 0755, true);

$user_id = $_POST['user_id'];
$title = $_POST['title'];
$description = $_POST['description'];
$content = $_POST['content'];
$notes = $_POST['notes'];

$imagePath = null;

if (isset($_FILES['image']) && $_FILES['image']['error'] === 0) {
    $filename = time() . "_" . $_FILES['image']['name'];
    $destination = $uploadDir . $filename;

    if (move_uploaded_file($_FILES['image']['tmp_name'], $destination)) {
        $imagePath = "uploads/" . $filename;
    }
}

$stmt = $conn->prepare("INSERT INTO courses (user_id, title, description, content, notes, image) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("isssss", $user_id, $title, $description, $content, $notes, $imagePath);

if ($stmt->execute()) {

    $course_id = $stmt->insert_id;

    if (isset($_POST['videos'])) {
         $videos = json_decode($_POST['videos'], true);

          foreach ($videos as $video) {

             if (!empty($video)) { 

                $stmt2 = $conn->prepare("INSERT INTO course_videos (course_id, video_link) VALUES (?, ?)");
                $stmt2->bind_param("is", $course_id, $video);
                $stmt2->execute();
              }
           }
      }

    echo json_encode(["status" => "success", "message" => "Course created successfully"]);

} else {
    echo json_encode(["status" => "error", "message" => "Failed to create course"]);
}
?>