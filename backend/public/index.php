<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: OPTIONS,GET,POST,PUT,DELETE");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

require_once __DIR__ . '/../src/Helpers/Response.php';
require_once __DIR__ . '/../src/Controllers/StaffController.php';
require_once __DIR__ . '/../src/Controllers/ShiftController.php';
require_once __DIR__ . '/../src/Models/Database.php';

use App\Controllers\StaffController;
use App\Controllers\ShiftController;
use App\Models\Database;
use App\Helpers\Response;

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uri = explode('/', $uri);

$requestMethod = $_SERVER["REQUEST_METHOD"];

if ($requestMethod == 'OPTIONS') {
    http_response_code(200);
    exit;
}

$db = new Database();
$connection = $db->getConnection();

try {
    if (isset($uri[2]) && $uri[1] === 'api') {
        $resource = $uri[2];
        
        switch ($resource) {
            case 'staff':
                $controller = new StaffController($connection);
                if ($requestMethod === 'GET') {
                    $controller->index();
                } elseif ($requestMethod === 'POST') {
                    $controller->store();
                } else {
                    Response::error("Method not allowed", 405);
                }
                break;
                
            case 'shifts':
                $controller = new ShiftController($connection);
                if ($requestMethod === 'GET') {
                    $controller->index();
                } elseif ($requestMethod === 'POST') {
                    $controller->store();
                } elseif ($requestMethod === 'PUT' && isset($uri[4]) && $uri[4] === 'assign') {
                    $id = (int) $uri[3];
                    $controller->assign($id);
                } else {
                    Response::error("Method not allowed or invalid endpoint", 405);
                }
                break;
                
            default:
                Response::error("API endpoint not found", 404);
                break;
        }
    } else {
        Response::error("Not Found", 404);
    }
} catch (\Exception $e) {
    error_log($e->getMessage());
    Response::error("Internal Server Error", 500);
}
