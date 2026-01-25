
<?php
header('Content-Type: application/json');
require_once 'db_connect.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? '';

// Basic Router
switch ($action) {
    case 'login':
    case 'auth/login': // Handle both standard and admin auth paths
        handleLogin($pdo);
        break;
    case 'register':
        handleRegister($pdo);
        break;
    case 'get_profiles':
    case 'get_users':
        handleGetProfiles($pdo);
        break;
    case 'update_profile':
    case 'update_user':
        handleUpdateProfile($pdo);
        break;
    case 'get_logs':
        handleGetLogs($pdo);
        break;
    case 'delete_user':
        handleDeleteUser($pdo);
        break;
    case 'create_order':
        handleCreateCashfreeOrder($pdo);
        break;
    default:
        echo json_encode(["error" => "Invalid Command: $action"]);
        break;
}

function handleLogin($pdo) {
    $data = json_decode(file_get_contents('php://input'), true);
    $email = $data['email'] ?? '';
    $password = $data['password'] ?? '';
    $role = $data['role'] ?? '';

    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if ($user && password_verify($password, $user['password_hash'])) {
        // Additional role check if provided
        if ($role && $user['role'] !== $role) {
            logEvent($pdo, "Unauthorized Role Attempt: $email as $role", $email, "Alert");
            http_response_code(401);
            echo json_encode(["error" => "Permission Denied"]);
            return;
        }

        $token = base64_encode($user['role'] . ":" . $user['email']);
        logEvent($pdo, "Successful Login", $user['email'], "Success");
        
        echo json_encode([
            "token" => $token,
            "role" => $user['role'],
            "email" => $user['email'],
            "id" => $user['id']
        ]);
    } else {
        logEvent($pdo, "Failed Login Attempt: $email", "Guest", "Warning");
        http_response_code(401);
        echo json_encode(["error" => "Identity Mismatch"]);
    }
}

function handleGetProfiles($pdo) {
    $stmt = $pdo->query("SELECT * FROM profiles p JOIN users u ON p.user_id = u.id");
    echo json_encode($stmt->fetchAll());
}

function handleDeleteUser($pdo) {
    $data = json_decode(file_get_contents('php://input'), true);
    $id = $data['id'] ?? '';
    
    if (!$id) {
        echo json_encode(["error" => "ID Required"]);
        return;
    }

    $stmt = $pdo->prepare("DELETE FROM profiles WHERE user_id = ?");
    $stmt->execute([$id]);
    $stmt = $pdo->prepare("DELETE FROM users WHERE id = ?");
    $stmt->execute([$id]);
    
    echo json_encode(["success" => true]);
}

/**
 * Creates a Cashfree Order for Event Subscription
 */
function handleCreateCashfreeOrder($pdo) {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $amount = $data['amount'] ?? 7999;
    $email = $data['customer_email'] ?? 'guest@example.com';
    $phone = $data['customer_phone'] ?? '9999999999';
    $name = $data['customer_name'] ?? 'Milan Artisan';
    $orderId = "MILAN_EVENT_" . time() . "_" . rand(100, 999);

    // Cashfree Sandbox URL. Use https://api.cashfree.com/pg/orders for production.
    $url = "https://sandbox.cashfree.com/pg/orders";

    // Use credentials from db_connect.php (needs to be added there)
    $clientId = defined('CASHFREE_APP_ID') ? CASHFREE_APP_ID : 'TEST103248386a3479a47890b02444648342301'; 
    $clientSecret = defined('CASHFREE_SECRET_KEY') ? CASHFREE_SECRET_KEY : 'TEST7e923e592754c01777d12170f20970a25619559c';

    $payload = [
        "order_amount" => (float)$amount,
        "order_currency" => "INR",
        "order_id" => $orderId,
        "customer_details" => [
            "customer_id" => "CUSTOMER_" . md5($email),
            "customer_name" => $name,
            "customer_email" => $email,
            "customer_phone" => $phone
        ],
        "order_meta" => [
            "return_url" => "https://milan-matrimony.com/payment-verification.php?order_id={order_id}"
        ]
    ];

    $headers = [
        "Content-Type: application/json",
        "x-api-version: 2023-08-01",
        "x-client-id: $clientId",
        "x-client-secret: $clientSecret"
    ];

    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($httpCode >= 200 && $httpCode < 300) {
        $orderResponse = json_decode($response, true);
        logEvent($pdo, "Cashfree Order Created: $orderId", $email, "Info");
        echo json_encode([
            "payment_session_id" => $orderResponse['payment_session_id'],
            "order_id" => $orderId
        ]);
    } else {
        http_response_code($httpCode);
        echo json_encode([
            "error" => "Gateway Rejection",
            "details" => json_decode($response, true)
        ]);
    }
}

function logEvent($pdo, $event, $user, $level) {
    $stmt = $pdo->prepare("INSERT INTO security_logs (event, user, level) VALUES (?, ?, ?)");
    $stmt->execute([$event, $user, $level]);
}
?>
