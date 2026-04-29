<?php
try {
    $pdo = new PDO('mysql:host=127.0.0.1;port=3307', 'root', '');
    $pdo->exec('CREATE DATABASE IF NOT EXISTS school_db;');
    echo "Database created.\n";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
