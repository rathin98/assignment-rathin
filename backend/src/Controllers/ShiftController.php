<?php
namespace App\Controllers;

use PDO;
use PDOException;
use App\Helpers\Response;

class ShiftController {
    private PDO $db;

    public function __construct(PDO $db) {
        $this->db = $db;
    }

    public function index() {
        $page = isset($_GET['page']) ? max(1, (int)$_GET['page']) : 1;
        $limit = isset($_GET['limit']) ? max(1, (int)$_GET['limit']) : 10;
        $offset = ($page - 1) * $limit;

        try {
            $countQuery = "SELECT COUNT(*) as total FROM shifts";
            $countStmt = $this->db->query($countQuery);
            $total = (int)$countStmt->fetch()['total'];

            $query = "SELECT s.*, st.name as staff_name FROM shifts s LEFT JOIN staff st ON s.staff_id = st.id ORDER BY s.day ASC, s.start_time ASC LIMIT :limit OFFSET :offset";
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
            error_log("DB Error in ShiftController::index: " . $e->getMessage());
            Response::error("Failed to fetch shifts", 500);
        }
    }

    public function store($input = null) {
        if ($input === null) {
            $input = (array) json_decode(file_get_contents('php://input'), TRUE);
        }
        
        $requiredFields = ['day', 'start_time', 'end_time', 'assigned_role'];
        foreach ($requiredFields as $field) {
            if (!isset($input[$field]) || empty(trim($input[$field]))) {
                Response::error(ucfirst(str_replace('_', ' ', $field)) . " is required");
            }
        }
        
        // Ensure they are valid time formats, but allow end_time < start_time for midnight shifts
        if (strtotime($input['start_time']) === false || strtotime($input['end_time']) === false) {
            Response::error("Invalid time format");
        }
        
        // If they are exactly the same, it's a 0-hour shift which is invalid
        if ($input['start_time'] === $input['end_time']) {
            Response::error("Start and end time cannot be the same");
        }
        
        $staff_id = isset($input['staff_id']) && $input['staff_id'] !== '' ? $input['staff_id'] : null;
        
        $query = "INSERT INTO shifts (day, start_time, end_time, assigned_role, staff_id) VALUES (:day, :start_time, :end_time, :assigned_role, :staff_id)";
        try {
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':day', $input['day']);
            $stmt->bindParam(':start_time', $input['start_time']);
            $stmt->bindParam(':end_time', $input['end_time']);
            $stmt->bindParam(':assigned_role', $input['assigned_role']);
            $stmt->bindParam(':staff_id', $staff_id);
            
            if ($stmt->execute()) {
                $input['id'] = $this->db->lastInsertId();
                Response::json(["message" => "Shift created successfully", "data" => $input], 201);
            } else {
                Response::error("Failed to create shift", 500);
            }
        } catch (PDOException $e) {
            error_log("DB Error in ShiftController::store: " . $e->getMessage());
            Response::error("Database error", 500);
        }
    }

    public function assign($id, $input = null) {
        if ($input === null) {
            $input = (array) json_decode(file_get_contents('php://input'), TRUE);
        }
        
        if (!isset($input['staff_id'])) {
            Response::error("staff_id is required");
        }

        $staff_id = trim($input['staff_id']);

        try {
            // Verify shift exists and fetch assigned_role
            $stmt = $this->db->prepare("SELECT assigned_role FROM shifts WHERE id = :id");
            $stmt->bindParam(':id', $id);
            $stmt->execute();
            $shift = $stmt->fetch();

            if (!$shift) {
                Response::error("Shift not found", 404);
            }

            // Verify staff exists and role matches
            $stmtStaff = $this->db->prepare("SELECT role FROM staff WHERE id = :staff_id");
            $stmtStaff->bindParam(':staff_id', $staff_id);
            $stmtStaff->execute();
            $staff = $stmtStaff->fetch();

            if (!$staff) {
                Response::error("Staff member not found", 404);
            }

            if ($staff['role'] !== $shift['assigned_role']) {
                Response::error("Staff member role does not match required role", 400);
            }

            $query = "UPDATE shifts SET staff_id = :staff_id WHERE id = :id";
            $stmtUpdate = $this->db->prepare($query);
            $stmtUpdate->bindParam(':staff_id', $staff_id);
            $stmtUpdate->bindParam(':id', $id);
            
            if ($stmtUpdate->execute()) {
                if ($stmtUpdate->rowCount() > 0) {
                    Response::json(["message" => "Shift assigned successfully"]);
                } else {
                    // Usually this means it was already assigned to this person or row didn't update
                    Response::json(["message" => "Shift already assigned to this staff member or not found"]);
                }
            } else {
                Response::error("Failed to assign shift", 500);
            }
        } catch (PDOException $e) {
            error_log("DB Error in ShiftController::assign: " . $e->getMessage());
            Response::error("Database error", 500);
        }
    }
}
