<?php
include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);

$title = $data['title'];
$description = $data['description'];
$due_date = $data['due_date'];
$category = $data['category'];

$stmt = $conn->prepare(
  "INSERT INTO tasks (title, description, due_date, category)
   VALUES (?, ?, ?, ?)"
);

$stmt->bind_param("ssss", $title, $description, $due_date, $category);
$stmt->execute();

echo json_encode(["success" => true]);
