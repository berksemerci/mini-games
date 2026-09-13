<!DOCTYPE html>

<?php
include("ayar.php");

date_default_timezone_set('Europe/Istanbul');

$Date = date('Y.m.d H:i:s');
$Name = $_GET['name'];
$Score = $_GET['score'];
$DilSecim = $_GET['lang'];

$IP = $_SERVER['REMOTE_ADDR'];
	
$sql = "INSERT INTO game (name, score, date, ip_adress) VALUES ('".$Name."','".$Score."','".$Date."','".$IP."')";
if (mysqli_query($conn, $sql))
{	
?>
<html >
	<head>
		<meta charset="UTF-8">
		<title>Mcolor - Match Color</title>
		<script src="http://s.codepen.io/assets/libs/modernizr.js" type="text/javascript"></script>
		<link rel="stylesheet" href="css/normalize.css">
		<link rel="stylesheet" href="css/style.css">
		<script src="https://ajax.googleapis.com/ajax/libs/jquery/1.11.3/jquery.min.js"></script>
		<link href='https://fonts.googleapis.com/css?family=Magra&subset=latin-ext' rel='stylesheet' type='text/css'>
	<link rel="shortcut icon" href="http://projects.berksemerci.com/MColor/icon.ico">
	</head>
	<body onload="showDialog()">
		<table width="100%">
			<?php include_once("banner1.php") ?>
			<td width="50%">  
			<div id="MainScreen" class="MainScreen">  
		<table>
<?php 
	$DilSecim = $_GET['lang'];; 
	if($DilSecim =="tr"){
?>
					  <tr><td colspan="2"><p>Oyun Bitti</p></td></tr>
					  <tr><td colspan="2"><a href="http://projects.berksemerci.com/MColor/"><img src="image/mcolor.png"></a><br><br>
					  <tr><td><h3>İsim : <?php echo $_GET['name']; ?></h3></td></tr> 
					  <tr><td><h1>Puan : <?php echo $_GET['score']; ?></h1></td></tr>  
					  <tr><td><h5><a href="http://projects.berksemerci.com/MColor" onClick="resite()"><u>Tekrar Oyna</u></a></h5></td></tr>  
					  </table>
					  <table align="center" width="70%"><tr><br>
					  <td><a href="https://www.facebook.com/mcolor.xyz"><img src="image/2.png"/></a></td>
					  <td><a href="https://twitter.com/Mcolor_xyz"><img src="image/1.png"/></a></td>
					  <td><a href="https://www.youtube.com/watch?v=BL2GHjLQaIE"><img src="image/3.png"/></a></td>
					  </tr></table>
					  <br>
					  <div class="comment"><p>Oyun Geliştiricisi : <a href="http://berksemerci.com/">Berk Semerci</a></p></div><br>				
<?php
	}
	if($DilSecim =="int"){
?>
					  <tr><td colspan="2"><p>Game Over</p></td></tr>
					  <tr><td colspan="2"><a href="http://projects.berksemerci.com/MColor/"><img src="image/mcolor.png"></a><br><br>
					  <tr><td><h3>Name : <?php echo $_GET['name']; ?></h3></td></tr> 
					  <tr><td><h1>Score : <?php echo $_GET['score']; ?></h1></td></tr>  
					  <tr><td><h5><a href="http://projects.berksemerci.com/MColor"><u>Play Again</u></a></h5></td></tr>  
					  </table>
					  <table align="center" width="70%"><tr><br>
					  <td><a href="https://www.facebook.com/mcolor"><img src="image/2.png"/></a></td>
					  <td><a href="https://twitter.com/Mcolor_xyz"><img src="image/1.png"/></a></td>
					  <td><a href="https://www.youtube.com/watch?v=BL2GHjLQaIE"><img src="image/3.png"/></a></td>
					  </tr></table>
					  <br>
					  <div class="comment"><p>Game Developer : <a href="http://berksemerci.com/">Berk Semerci</a></p></div><br>					
<?php
	}
?>
		<form action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_top">
			<input type="hidden" name="cmd" value="_s-xclick">
			<input type="hidden" name="hosted_button_id" value="X8XW8WVNM8EP4">
			<input type="image" src="https://www.paypalobjects.com/en_US/GB/i/btn/btn_donateCC_LG.gif" border="0" name="submit" alt="PayPal – The safer, easier way to pay online.">
			<img alt="" border="0" src="https://www.paypalobjects.com/tr_TR/i/scr/pixel.gif" width="1" height="1">
		</form>
	</div>
	</td>
	<?php include_once("banner2.php") ?>
	<script src='http://cdnjs.cloudflare.com/ajax/libs/sketch.js/1.0.0/sketch.min.js'></script>
	<script src="js/index.js"></script>
	</table>    
	</body>
</html>		
<?php 
mysqli_close($conn);
}
else
{
	mysqli_close($conn);
	?>
		<script type="text/javascript">
			alert("!!! Score Couldn't be Sent");
			window.location = "http://projects.berksemerci.com/MColor/";
		</script>
	<?php
}
?>


