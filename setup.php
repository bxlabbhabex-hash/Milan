<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    die(json_encode(["status" => "error", "message" => "POST required"]));
}

$host = $_POST['db_host'];
$name = $_POST['db_name'];
$user = $_POST['db_user'];
$pass = $_POST['db_pass'];
$apiKey = $_POST['api_key'];

try {
    // 1. Test Connection
    $pdo = new PDO("mysql:host=$host", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // 2. Create Database
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `$name` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `$name` text");

    // 3. Create Tables
    $pdo->exec("CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(50) PRIMARY KEY,
        email VARCHAR(100) UNIQUE,
        phone_number VARCHAR(20) UNIQUE,
        password_hash VARCHAR(255),
        role VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS profiles (
        user_id VARCHAR(50) PRIMARY KEY,
        full_name VARCHAR(100),
        age INT,
        gender VARCHAR(20),
        religion VARCHAR(50),
        location VARCHAR(100),
        profession VARCHAR(100),
        income VARCHAR(50),
        bio TEXT,
        image_url TEXT,
        secondary_images JSON,
        is_premium BOOLEAN DEFAULT 0,
        membership_level VARCHAR(50),
        verification_status VARCHAR(50),
        FOREIGN KEY(user_id) REFERENCES users(id)
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS security_logs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        event TEXT,
        user VARCHAR(100),
        level VARCHAR(20),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )");

    // 4. Seed Admin
    $adminId = 'admin-' . bin2hex(random_bytes(3));
    $adminPass = password_hash('admin123', PASSWORD_BCRYPT);
    $pdo->prepare("INSERT IGNORE INTO users (id, email, phone_number, password_hash, role) VALUES (?, ?, ?, ?, ?)")
        ->execute([$adminId, 'admin@demo.com', '+919999999999', $adminPass, 'Admin']);
    
    $pdo->prepare("INSERT IGNORE INTO profiles (user_id, full_name, is_premium, membership_level) VALUES (?, ?, ?, ?)")
        ->execute([$adminId, 'System Administrator', 1, 'Platinum']);

    // 5. Generate db_connect.php
    $configContent = "<?php\n"
        . "define('DB_HOST', '$host');\n"
        . "define('DB_NAME', '$name');\n"
        . "define('DB_USER', '$user');\n"
        . "define('DB_PASS', '$pass');\n"
        . "define('GEMINI_API_KEY', '$apiKey');\n"
        . "\ntry {\n"
        . "    \$pdo = new PDO(\"mysql:host=\" . DB_HOST . \";dbname=\" . DB_NAME . \";charset=utf8mb4\", DB_USER, DB_PASS);\n"
        . "    \$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);\n"
        . "    \$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);\n"
        . "} catch (PDOException \$e) {\n"
        . "    die(json_encode([\"error\" => \"Database Failure\"]));\n"
        . "}\n"
        . "?>";
    
    file_put_contents('db_connect.php', $configContent);

    echo json_encode(["status" => "success", "message" => "Milan Core Activated"]);

} catch (PDOException $e) {
    echo json_encode(["status" => "error", "message" => "Database Connection Failed: " . $e->getMessage()]);
}
?>