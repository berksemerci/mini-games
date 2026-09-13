<?php
	$dbhost = "localhost";
	$dbuser = "u9086050_root";
	$dbpass = "1Cr+2Bkt";
	$db = "u9086050_game";
	$conn = new mysqli($dbhost, $dbuser, $dbpass,$db) or die("Connect failed: %s\n". $conn -> error);   
?>