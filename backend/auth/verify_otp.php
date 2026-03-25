<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

include("../config/db.php");

$data = json_decode(file_get_contents("php://input"), true);

$email = $data['email'];
$otp = $data['otp'];

$stmt = $conn->prepare("
    SELECT * FROM otp_verification 
    WHERE email=? AND otp=? 
    AND created_at >= NOW() - INTERVAL 5 MINUTE
");

$stmt->bind_param("si", $email, $otp);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {

    $userStmt = $conn->prepare("SELECT id FROM users WHERE email=?");
    $userStmt->bind_param("s", $email);
    $userStmt->execute();
    $user = $userStmt->get_result()->fetch_assoc();

    $deleteStmt = $conn->prepare("
        DELETE FROM otp_verification 
        WHERE email=? 
        ORDER BY created_at DESC 
        LIMIT 1
    ");
    $deleteStmt->bind_param("s", $email);
    $deleteStmt->execute();

    echo json_encode([
        "status" => "success",
        "user_id" => $user['id']
    ]);

} else {
    echo json_encode([
        "status" => "error",
        "message" => "Invalid or expired OTP"
    ]);
}
?>