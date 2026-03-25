<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

include("../config/db.php");

$user_id = $_GET['user_id'];

$base_url = "http://localhost/edushare/backend/";

$result = $conn->query("SELECT * FROM courses WHERE user_id='$user_id'");

$data = [];

while ($row = $result->fetch_assoc()) {

  if (!empty($row['image'])) {
    $row['image'] = $base_url . $row['image'];
  } else {
    $row['image'] = null;
  }

  $data[] = $row;
}

echo json_encode($data);
?>