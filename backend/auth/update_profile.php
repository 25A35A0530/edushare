<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

include("../config/db.php");

$user_id = $_POST['user_id'];
$name = $_POST['name'] ?? '';

$profile_image = null;
if(isset($_FILES['profile_image']) && $_FILES['profile_image']['error'] === 0){
    $ext = pathinfo($_FILES['profile_image']['name'], PATHINFO_EXTENSION);
    $filename = 'user_' . $user_id . '_' . time() . '.' . $ext;
    $destination = "../uploads/" . $filename;
    if(move_uploaded_file($_FILES['profile_image']['tmp_name'], $destination)){
        $profile_image = "uploads/" . $filename;
    }
}

if($profile_image){
    $stmt = $conn->prepare("UPDATE users SET name=?, profile_image=? WHERE id=?");
    $stmt->bind_param("ssi", $name, $profile_image, $user_id);
} else {
    $stmt = $conn->prepare("UPDATE users SET name=? WHERE id=?");
    $stmt->bind_param("si", $name, $user_id);
}

if($stmt->execute()){
    echo json_encode(["status"=>"success","message"=>"Profile updated successfully"]);
} else {
    echo json_encode(["status"=>"error","message"=>"Failed to update profile"]);
}
?>