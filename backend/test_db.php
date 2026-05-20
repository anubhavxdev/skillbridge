<?php
try {
    $pdo = new PDO('mysql:host=localhost;dbname=skill_india', 'root', '');
    echo "Connected via localhost!";
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
