<?php
use PHPUnit\Framework\TestCase;
use App\Controllers\ShiftController;

class ShiftTest extends TestCase {
    private PDO $pdo;
    private ShiftController $controller;

    protected function setUp(): void {
        $this->pdo = new PDO('sqlite::memory:');
        $this->pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $this->pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        
        $this->pdo->exec("
            CREATE TABLE shifts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                day DATE NOT NULL,
                start_time TIME NOT NULL,
                end_time TIME NOT NULL,
                assigned_role TEXT NOT NULL,
                staff_id INTEGER DEFAULT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        ");
        $this->pdo->exec("
            CREATE TABLE staff (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                role TEXT NOT NULL,
                phone_number TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        ");

        $this->controller = new ShiftController($this->pdo);
    }

    public function testCreateShiftSuccessfully() {
        $input = [
            'day' => '2023-12-01',
            'start_time' => '09:00',
            'end_time' => '17:00',
            'assigned_role' => 'Server'
        ];
        
        ob_start();
        $this->controller->store($input);
        $output = ob_get_clean();

        $this->assertEquals(201, http_response_code());
        $json = json_decode($output, true);
        $this->assertEquals('Shift created successfully', $json['message']);
        
        $stmt = $this->pdo->query("SELECT * FROM shifts");
        $shifts = $stmt->fetchAll();
        $this->assertCount(1, $shifts);
    }

    public function testCreateShiftMissingFields() {
        $input = ['day' => '2023-12-01'];
        
        ob_start();
        $this->controller->store($input);
        $output = ob_get_clean();

        $this->assertEquals(400, http_response_code());
        $json = json_decode($output, true);
        $this->assertStringContainsString('is required', $json['error']);
    }

    public function testCreateShiftInvalidTime() {
        $input = [
            'day' => '2023-12-01',
            'start_time' => '17:00',
            'end_time' => 'invalid',
            'assigned_role' => 'Server'
        ];
        
        ob_start();
        $this->controller->store($input);
        $output = ob_get_clean();

        $this->assertEquals(400, http_response_code());
        $json = json_decode($output, true);
        $this->assertEquals('Invalid time format', $json['error']);
    }

    public function testAssignShiftSuccessfully() {
        $this->pdo->exec("INSERT INTO shifts (day, start_time, end_time, assigned_role) VALUES ('2023-12-01', '09:00', '17:00', 'Server')");
        $shiftId = $this->pdo->lastInsertId();
        
        $this->pdo->exec("INSERT INTO staff (name, role) VALUES ('Alice', 'Server')");
        $staffId = $this->pdo->lastInsertId();

        $input = ['staff_id' => $staffId];
        
        ob_start();
        $this->controller->assignShift($shiftId, $input);
        $output = ob_get_clean();

        $this->assertEquals(200, http_response_code());
        $json = json_decode($output, true);
        $this->assertEquals('Shift assigned successfully', $json['message']);

        $stmt = $this->pdo->query("SELECT staff_id FROM shifts WHERE id = $shiftId");
        $shift = $stmt->fetch();
        $this->assertEquals($staffId, $shift['staff_id']);
    }

    public function testAssignShiftToWrongRole() {
        $this->pdo->exec("INSERT INTO shifts (day, start_time, end_time, assigned_role) VALUES ('2023-12-01', '09:00', '17:00', 'Cook')");
        $shiftId = $this->pdo->lastInsertId();
        
        $this->pdo->exec("INSERT INTO staff (name, role) VALUES ('Alice', 'Server')");
        $staffId = $this->pdo->lastInsertId();

        $input = ['staff_id' => $staffId];
        
        ob_start();
        $this->controller->assignShift($shiftId, $input);
        $output = ob_get_clean();

        $this->assertEquals(400, http_response_code());
        $json = json_decode($output, true);
        $this->assertEquals('Staff member role does not match required role', $json['error']);
    }
}
