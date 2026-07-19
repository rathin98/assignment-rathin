<?php
use PHPUnit\Framework\TestCase;
use App\Controllers\StaffController;

class StaffTest extends TestCase {
    private PDO $pdo;
    private StaffController $controller;

    protected function setUp(): void {
        $this->pdo = new PDO('sqlite::memory:');
        $this->pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $this->pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        
        $this->pdo->exec("
            CREATE TABLE staff (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                role TEXT NOT NULL,
                phone_number TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        ");

        $this->controller = new StaffController($this->pdo);
    }

    public function testGetAllStaffReturnsEmptyWhenNoStaff() {
        ob_start();
        $this->controller->index();
        $output = ob_get_clean();

        $this->assertEquals(200, http_response_code());
        $json = json_decode($output, true);
        $this->assertEquals([], $json['data']);
    }

    public function testCreateStaffSuccessfully() {
        $input = ['name' => 'John Doe', 'role' => 'Server', 'phone_number' => '1234567890'];
        
        ob_start();
        $this->controller->store($input);
        $output = ob_get_clean();

        $this->assertEquals(201, http_response_code());
        $json = json_decode($output, true);
        $this->assertEquals('Staff created successfully', $json['message']);
        $this->assertEquals('John Doe', $json['data']['name']);
        
        $stmt = $this->pdo->query("SELECT * FROM staff");
        $staff = $stmt->fetchAll();
        $this->assertCount(1, $staff);
        $this->assertEquals('John Doe', $staff[0]['name']);
    }

    public function testCreateStaffMissingName() {
        $input = ['role' => 'Server'];
        
        ob_start();
        $this->controller->store($input);
        $output = ob_get_clean();

        $this->assertEquals(400, http_response_code());
        $json = json_decode($output, true);
        $this->assertEquals('Name is required', $json['error']);
    }
}
