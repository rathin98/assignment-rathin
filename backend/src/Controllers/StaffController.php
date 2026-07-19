<?php
namespace App\Controllers;

use PDO;
use PDOException;
use App\Helpers\Response;

class StaffController {
    private PDO $db;

    public function __construct(PDO $db) {
        $this->db = $db;
    }

    public function index() {
        $page = isset($_GET['page']) ? max(1, (int)$_GET['page']) : 1;
        $limit = isset($_GET['limit']) ? max(1, (int)$_GET['limit']) : 10;
        $offset = ($page - 1) * $limit;

        try {
            // Get total count
            $countQuery = "SELECT COUNT(*) as total FROM staff";
            $countStmt = $this->db->query($countQuery);
            $total = (int)$countStmt->fetch()['total'];

            // Get paginated data
            $query = "SELECT * FROM staff ORDER BY created_at DESC LIMIT :limit OFFSET :offset";
            $stmt = $this->db->prepare($query);
            $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
            $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
            $stmt->execute();
            $result = $stmt->fetchAll();

            Response::json([
                'data' => $result,
                'meta' => [
                    'page' => $page,
                    'limit' => $limit,
                    'total' => $total
                ]
            ]);
        } catch (PDOException $e) {
            error_log("DB Error in StaffController::index: " . $e->getMessage());
            Response::error("Failed to fetch staff", 500);
        }
    }

    public function store($input = null) {
        if ($input === null) {
            $input = (array) json_decode(file_get_contents('php://input'), TRUE);
        }
        
        if (!isset($input['name']) || empty(trim($input['name']))) {
            Response::error("Name is required");
        }
        
        if (!isset($input['role']) || empty(trim($input['role']))) {
            Response::error("Role is required");
        }
        
        $name = trim($input['name']);
        $role = trim($input['role']);
        $phone_number = isset($input['phone_number']) ? trim($input['phone_number']) : null;

        $query = "INSERT INTO staff (name, role, phone_number) VALUES (:name, :role, :phone_number)";
        try {
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':name', $name);
            $stmt->bindParam(':role', $role);
            $stmt->bindParam(':phone_number', $phone_number);
            
            if ($stmt->execute()) {
                $input['id'] = $this->db->lastInsertId();
                Response::json(["message" => "Staff created successfully", "data" => $input], 201);
            } else {
                Response::error("Failed to create staff member", 500);
            }
        } catch (PDOException $e) {
            error_log("DB Error in StaffController::store: " . $e->getMessage());
            Response::error("Database error", 500);
        }
    }
}
