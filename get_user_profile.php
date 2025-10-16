<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');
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

// Check if user_id is provided
if (!isset($_GET['user_id'])) {
    echo json_encode(["success" => false, "message" => "User ID is required"]);
    exit();
}

$user_id = $_GET['user_id'];

try {
    // Get user profile
    $stmt = $conn->prepare("SELECT id, first_name, last_name, email, phone, role, created_at FROM users WHERE id = :user_id");
    $stmt->bindParam(':user_id', $user_id);
    $stmt->execute();
    
    if ($stmt->rowCount() == 0) {
        echo json_encode(["success" => false, "message" => "User not found"]);
        exit();
    }
    
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    // Get user orders
    $stmt = $conn->prepare("SELECT COUNT(*) as total_orders, SUM(amount) as total_spent FROM orders WHERE user_id = :user_id");
    $stmt->bindParam(':user_id', $user_id);
    $stmt->execute();
    $order_stats = $stmt->fetch(PDO::FETCH_ASSOC);
    
    $response = [
        "success" => true,
        "user" => [
            "id" => $user['id'],
            "name" => $user['first_name'] . ' ' . $user['last_name'],
            "email" => $user['email'],
            "phone" => $user['phone'],
            "role" => $user['role'],
            "created_at" => $user['created_at'],
            "total_orders" => (int)$order_stats['total_orders'],
            "total_spent" => (float)$order_stats['total_spent']
        ]
    ];
    
    echo json_encode($response);
} catch(PDOException $e) {
    echo json_encode(["success" => false, "message" => "Error: " . $e->getMessage()]);
}

$conn = null;
?>
