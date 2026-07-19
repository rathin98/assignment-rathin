<?php
namespace App\Helpers;

class Response {
    public static function json($data, int $status = 200) {
        http_response_code($status);
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode($data);
        exit;
    }

    public static function error(string $message, int $status = 400) {
        self::json(['error' => $message], $status);
    }
}
