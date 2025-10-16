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

// Get search query if available
$search = isset($_GET['search']) ? $_GET['search'] : '';
$page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
$limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 10;
$offset = ($page - 1) * $limit;

try {
    if (!empty($search)) {
        // Search for users
        $stmt = $conn->prepare("
            SELECT u.id, u.first_name, u.last_name, u.email, u.phone, u.role, u.created_at,
                   COUNT(o.id) as order_count, 
                   IFNULL(SUM(o.amount), 0) as total_spent
            FROM users u
            LEFT JOIN orders o ON u.id = o.user_id
            WHERE u.first_name LIKE :search 
               OR u.last_name LIKE :search 
               OR u.email LIKE :search 
               OR u.phone LIKE :search
            GROUP BY u.id
            ORDER BY u.first_name
            LIMIT :limit OFFSET :offset
        ");
        $search_param = "%$search%";
        $stmt->bindParam(':search', $search_param);
    } else {
        // Get all users
        $stmt = $conn->prepare("
            SELECT u.id, u.first_name, u.last_name, u.email, u.phone, u.role, u.created_at,
                   COUNT(o.id) as order_count, 
                   IFNULL(SUM(o.amount), 0) as total_spent
            FROM users u
            LEFT JOIN orders o ON u.id = o.user_id
            GROUP BY u.id
            ORDER BY u.first_name
            LIMIT :limit OFFSET :offset
        ");
    }
    
    $stmt->bindParam(':limit', $limit, PDO::PARAM_INT);
    $stmt->bindParam(':offset', $offset, PDO::PARAM_INT);
    $stmt->execute();
    
    // Count total users for pagination
    if (!empty($search)) {
        $count_stmt = $conn->prepare("
            SELECT COUNT(*) as total 
            FROM users 
            WHERE first_name LIKE :search 
               OR last_name LIKE :search 
               OR email LIKE :search 
               OR phone LIKE :search
        ");
        $count_stmt->bindParam(':search', $search_param);
    } else {
        $count_stmt = $conn->prepare("SELECT COUNT(*) as total FROM users");
    }
    $count_stmt->execute();
    $total_count = $count_stmt->fetch(PDO::FETCH_ASSOC)['total'];
    
    $users = [];
    while($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        // Format the amount with rupee symbol
        $total_spent = '₹' . number_format($row['total_spent'], 2);
        
        $users[] = [
            "id" => $row['id'],
            "name" => $row['first_name'] . ' ' . $row['last_name'],
            "email" => $row['email'],
            "phone" => $row['phone'],
            "role" => $row['role'],
            "orders" => (int)$row['order_count'],
            "spent" => $total_spent,
            "status" => $row['order_count'] > 0 ? 'Active' : 'Inactive',
            "joined" => date('M j, Y', strtotime($row['created_at']))
        ];
    }
    
    $response = [
        "success" => true,
        "data" => $users,
        "pagination" => [
            "page" => $page,
            "limit" => $limit,
            "total" => (int)$total_count,
            "pages" => ceil($total_count / $limit)
        ]
    ];
    
    echo json_encode($response);
} catch(PDOException $e) {
    echo json_encode(["success" => false, "message" => "Error: " . $e->getMessage()]);
}

$conn = null;
?>
