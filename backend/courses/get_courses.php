<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

include("../config/db.php");

$result = $conn->query("SELECT * FROM courses");

$courses = [];

while ($row = $result->fetch_assoc()) {

    if (!empty($row['image'])) {
        $row['image'] = "http://localhost/edushare/backend/" . $row['image'];
    }

    $courses[] = $row;
}

echo json_encode($courses);
?>