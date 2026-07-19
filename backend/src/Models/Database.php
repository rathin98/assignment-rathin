<?php
namespace App\Models;

use PDO;
use PDOException;

class Database {
    private ?PDO $pdo = null;

    public function getConnection(): ?PDO {
        if ($this->pdo === null) {
            $host = getenv('DB_HOST') ?: '127.0.0.1';
            $db_name = getenv('DB_NAME') ?: 'scheduling_system';
            $username = getenv('DB_USER') ?: 'root';
            $password = getenv('DB_PASS') ?: 'root';

            try {
                $this->pdo = new PDO(
                    "mysql:host=" . $host . ";dbname=" . $db_name,
                    $username,
                    $password
                );
                $this->pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
                $this->pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
            } catch(PDOException $exception) {
                http_response_code(500);
                echo json_encode(["error" => "Database connection error"]);
                exit;
            }
        }
        return $this->pdo;
    }
}
