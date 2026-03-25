<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

include("../config/db.php");

$user_id = $_GET['user_id'] ?? 0;

$stmt = $conn->prepare("SELECT id, name, email, profile_image FROM users WHERE id=?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();

if($result->num_rows > 0){
    echo json_encode($result->fetch_assoc());
} else {
    echo json_encode(["status"=>"error","message"=>"User not found"]);
}
?>