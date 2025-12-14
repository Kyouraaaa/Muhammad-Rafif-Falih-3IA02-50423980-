<?php
header("Content-Type: application/json");
require "db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data["id"])) {
  http_response_code(400);
  echo json_encode(["error" => "ID tidak ditemukan"]);
  exit;
}

$id = (int) $data["id"];
$title = $data["title"] ?? "";
$description = $data["description"] ?? "";
$due_date = $data["due_date"] ?? null;
$category = $data["category"] ?? "";
$status = $data["status"] ?? "pending";

$stmt = $conn->prepare("
  UPDATE tasks 
  SET title = ?, description = ?, due_date = ?, category = ?, status = ?
  WHERE id = ?
");

$stmt->bind_param(
  "sssssi",
  $title,
  $description,
  $due_date,
  $category,
  $status,
  $id
);

if ($stmt->execute()) {
  echo json_encode(["success" => true]);
} else {
  http_response_code(500);
  echo json_encode(["error" => $stmt->error]);
}
