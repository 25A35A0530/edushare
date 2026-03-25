<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

include("../config/db.php");

$data = json_decode(file_get_contents("php://input"), true);
$email = $data['email'] ?? '';

if (!$email) {
    echo json_encode([
        "status" => "error",
        "message" => "Email not provided"
    ]);
    exit;
}

$otp = rand(100000, 999999);

$stmt = $conn->prepare("UPDATE otp_verification SET otp=?, created_at=NOW() WHERE email=?");
if (!$stmt) {
    echo json_encode([
        "status" => "error",
        "message" => "Prepare failed: " . $conn->error
    ]);
    exit;
}

$stmt->bind_param("is", $otp, $email);

if (!$stmt->execute()) {
    echo json_encode([
        "status" => "error",
        "message" => "Execute failed: " . $stmt->error
    ]);
    exit;
}

if ($stmt->affected_rows === 0) {
    echo json_encode([
        "status" => "error",
        "message" => "Email not found"
    ]);
    exit;
}

require __DIR__ . '/../../PHPMailer-master/src/PHPMailer.php';
require __DIR__ . '/../../PHPMailer-master/src/SMTP.php';
require __DIR__ . '/../../PHPMailer-master/src/Exception.php';
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$mail = new PHPMailer(true);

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
    $mail->Subject = 'Your OTP';
    $mail->Body = "Your new OTP is <b>$otp</b>. It is valid for 5 minutes.";

    $mail->send();

    echo json_encode([
        "status" => "otp_sent",
        "message" => "OTP sent to your email"
    ]);

} catch (Exception $e) {
    echo json_encode([
        "status" => "error",
        "message" => "Mail failed: " . $mail->ErrorInfo
    ]);
}
?>