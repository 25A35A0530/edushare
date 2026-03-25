<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

include("../config/db.php");

$data = json_decode(file_get_contents("php://input"), true);

$email = $data['email'];
$password = $data['password'];

$stmt = $conn->prepare("SELECT * FROM users WHERE email=?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode(["status" => "error", "message" => "User not found"]);
    exit();
}

$user = $result->fetch_assoc();

if (password_verify($password, $user['password'])) {

    $otp = rand(100000, 999999);

    // Insert OTP
    $stmt = $conn->prepare("INSERT INTO otp_verification (email, otp) VALUES (?, ?)");
    $stmt->bind_param("si", $email, $otp);
    $stmt->execute();

    // PHPMailer
    require __DIR__ . '/../../PHPMailer-master/src/PHPMailer.php';
    require __DIR__ . '/../../PHPMailer-master/src/SMTP.php';
    require __DIR__ . '/../../PHPMailer-master/src/Exception.php';
    $mail = new PHPMailer\PHPMailer\PHPMailer(true);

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
        $mail->Subject = 'OTP Verification';
        $mail->Body = "Your OTP is <b>$otp</b>. It expires in 5 minutes.";

        $mail->send();

        echo json_encode([
            "status" => "otp_sent",
            "message" => "OTP sent to email"
        ]);

    } catch (Exception $e) {
        echo json_encode(["status" => "error", "message" => "Email not sent"]);
    }

} else {
    echo json_encode(["status" => "error", "message" => "Invalid password"]);
}
?>