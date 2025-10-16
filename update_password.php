<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, PUT');
header('Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With');

// Database connection
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "ecommercify";

try {
    $conn = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(["success" => false, "message" => "Connection failed: " . $e->getMessage()]);
    exit();
}

// Get the POST data
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["success" => false, "message" => "No data provided"]);
    exit();
}

// Validate required fields
if (!isset($data['user_id']) || !isset($data['current_password']) || !isset($data['new_password'])) {
    echo json_encode(["success" => false, "message" => "Missing required fields"]);
    exit();
}

try {
    // Get the user's current password hash
    $stmt = $conn->prepare("SELECT password FROM users WHERE id = :user_id");
    $stmt->bindParam(':user_id', $data['user_id']);
    $stmt->execute();
    
    if ($stmt->rowCount() == 0) {
        echo json_encode(["success" => false, "message" => "User not found"]);
        exit();
    }
    
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    // Verify the current password
    if (!password_verify($data['current_password'], $user['password'])) {
        echo json_encode(["success" => false, "message" => "Current password is incorrect"]);
        exit();
    }
    
    // Hash the new password
    $hashed_password = password_hash($data['new_password'], PASSWORD_DEFAULT);
    
    // Update the password
    $stmt = $conn->prepare("UPDATE users SET password = :password WHERE id = :user_id");
    $stmt->bindParam(':password', $hashed_password);
    $stmt->bindParam(':user_id', $data['user_id']);
    $stmt->execute();
    
    echo json_encode([
        "success" => true,
        "message" => "Password updated successfully"
    ]);
} catch(PDOException $e) {
    echo json_encode(["success" => false, "message" => "Error: " . $e->getMessage()]);
}

$conn = null;
?>
