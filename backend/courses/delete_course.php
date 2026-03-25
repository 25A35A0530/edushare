<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

include("../config/db.php");

$data = json_decode(file_get_contents("php://input"), true);

$course_id = $data['course_id'];
$user_id = $data['user_id'];

$check = $conn->query("SELECT * FROM courses WHERE id='$course_id' AND user_id='$user_id'");

if ($check->num_rows === 0) {
    echo json_encode([
        "status" => "error",
        "message" => "Unauthorized! You can't delete this course"
    ]);
    exit();
}

$courseData = $check->fetch_assoc();
$course_title = $courseData['title'];
$creator_id = $courseData['user_id']; 

$userQuery = $conn->query("SELECT email FROM users WHERE id='$creator_id'");
$userData = $userQuery->fetch_assoc();

if (!$userData || !$userData['email']) {
    echo json_encode([
        "status" => "error",
        "message" => "User email not found"
    ]);
    exit();
}

$email = $userData['email'];

$conn->query("DELETE FROM quizzes WHERE course_id='$course_id'");
$conn->query("DELETE FROM enrollments WHERE course_id='$course_id'");

$conn->query("DELETE FROM courses WHERE id='$course_id'");

require __DIR__ . '/../../PHPMailer-master/src/PHPMailer.php';
require __DIR__ . '/../../PHPMailer-master/src/SMTP.php';
require __DIR__ . '/../../PHPMailer-master/src/Exception.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$mail = new PHPMailer(true);

$mailSent = false;

try {
    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'spandanatripurala3@gmail.com';
    $mail->Password = 'lxar luko cmss oaqc';
    $mail->SMTPSecure = 'tls';
    $mail->Port = 587;

    $mail->setFrom('spandanatripurala3@gmail.com', 'EduShare');
    $mail->addAddress($email);

    $mail->isHTML(true);
    $mail->Subject = 'Course Deleted Notification';

    $mail->Body = "
        <h2 style='color:#4e73df;'>EduShare</h2>
        <p>Your course <b>$course_title</b> has been deleted successfully.</p>
        <p>If this was not done by you, please contact support.</p>
    ";

    $mail->send();
    $mailSent = true;

} catch (Exception $e) {
    error_log("Mail Error: " . $mail->ErrorInfo);
}

echo json_encode([
    "status" => "success",
    "message" => $mailSent 
        ? "Course deleted and email sent"
        : "Course deleted (email failed)"
]);
?>