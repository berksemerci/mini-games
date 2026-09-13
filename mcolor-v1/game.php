<!DOCTYPE html>

<?php 

$DilSecim = $_GET['lang'];

if($DilSecim=="int")
{
?>
<html >
	<head>
		<meta charset="UTF-8">
		<title>Match-Color Only One Minutes</title>
		<script src="http://s.codepen.io/assets/libs/modernizr.js" type="text/javascript"></script>
		<link rel="stylesheet" href="css/normalize.css">
		<link rel="stylesheet" href="css/style.css">
		<script src="https://ajax.googleapis.com/ajax/libs/jquery/1.11.3/jquery.min.js"></script>
		<link href='https://fonts.googleapis.com/css?family=Magra&subset=latin-ext' rel='stylesheet' type='text/css'>
		<script type="text/javascript">
		$(document).ready(function() {
			 $("#table1").load("select.php");   
			 $("#table2").load("total.php");  
		});


		function ShowMain() { 

					/*Divleri gizle*/
			$(document).ready(function () {
			$('div#container').hide();
			$('div#bilgi').hide();
		});

		} 

		function CloseMain() { 

			 if ($("#txtName").val() == "")
			 {
			  alert("Name Not Null !!!");
			 }
			 else
			 {
				/*span içine text veri yazdırma*/
			$("#spanName").html($("#txtName").val());  
			
			$('div#MainScreen').hide(); 
					/*Divleri göster*/
			$(document).ready(function () {
			$('div#container').show();
			$('div#bilgi').show();
		});
			setTimeout(function(){ alert("Time's up !!!"); window.location = "result.php?name=" + document.getElementById("spanName").innerHTML + "&score="  + document.getElementById("score").innerHTML + "&lang=int" }, 60000);
			 }
		} 
		</script>
		<link rel="shortcut icon" href="http://projects.berksemerci.com/MColor/icon.ico">
	</head>
  
	<body onload="ShowMain()">
		<table width="100%">
		<?php include_once("banner1.php") ?>
			<td width="50%">			 
				<div id="MainScreen" class="MainScreen">  
					<table align="center">
						<tr><td><p>Makes you the most points in one minute.</p></td></tr>
						<tr><td><a href="http://projects.berksemerci.com/MColor/"><img src="image/mcolor.png"></a><br></td></tr>
						<tr>
							<td>
								<div class="comment">
									<p>It can only be destroyed with the same color side by side, and boxes.</p>
									<p>The color of the at least two side by side container and the same.</p>
									<p>You can click on the box to destroy any of these.</p>
									<p>Every wrong will bring you negative points.</p>
									<p>How to play : <a href="https://youtu.be/BL2GHjLQaIE">Tutorial Video</a></p>
								</div><br>
							</td>
						</tr>
						<tr><td>Name : <input id="txtName" type="text" name="fname" />  
						<input type="submit" value="Play Game" onclick="CloseMain()"/><br><br></td></tr>  
					</table>
					<table id="table1" align="center" width="100%" border="1"></table>
					<table id="table2" align="center" width="100%"></table>
					<div class="comment"><p>Game Developer : <a href="http://berksemerci.com/">Berk Semerci</a></p></div>
					<form action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_top">
						<input type="hidden" name="cmd" value="_s-xclick">
						<input type="hidden" name="hosted_button_id" value="X8XW8WVNM8EP4">
						<input type="image" src="https://www.paypalobjects.com/en_US/GB/i/btn/btn_donateCC_LG.gif" border="0" name="submit" alt="PayPal – The safer, easier way to pay online.">
						<img alt="" border="0" src="https://www.paypalobjects.com/tr_TR/i/scr/pixel.gif" width="1" height="1">
					</form>
				</div>			 
				<div id="container">
					<div class="hud">
						<table width="100%">
							<tr>
								<form>
									<td align="left">Name: <span id="spanName" name="name">  </span></td>
									<td align="right">Score: <span id="score" class="score" name="score">0</span></td>
								</form>
							</tr>
						</table>
					</div>
				</div>
				<div id="bilgi" class="comment">
					<p>Don't forget per the wrong clicks -1000 points.</p>
					<p>Only 1 minute for all. Be careful ;)</p>
					<p>Game Developer : <a href="http://berksemerci.com/">Berk Semerci</a></p>
				</div>
			</td>
			<?php include_once("banner2.php") ?>
			<script src='http://cdnjs.cloudflare.com/ajax/libs/sketch.js/1.0.0/sketch.min.js'></script>
			<script src="js/index.js"></script>
		</table>    
	</body>
</html>
<?php
}
if($DilSecim=="tr")
{
?>
<html >
	<head>
		<meta charset="UTF-8">
		<title>Renkleri Eşleştirmek İçin Sadece 1 Dakika</title>
		<script src="http://s.codepen.io/assets/libs/modernizr.js" type="text/javascript"></script>
		<link rel="stylesheet" href="css/normalize.css">
		<link rel="stylesheet" href="css/style.css">
		<script src="https://ajax.googleapis.com/ajax/libs/jquery/1.11.3/jquery.min.js"></script>
		<link href='https://fonts.googleapis.com/css?family=Magra&subset=latin-ext' rel='stylesheet' type='text/css'>
		<script type="text/javascript">
		$(document).ready(function() {
			 $("#table1").load("select.php");   
			 $("#table2").load("total.php");  
		});


		function ShowMain() { 

					/*Divleri gizle*/
			$(document).ready(function () {
			$('div#container').hide();
			$('div#bilgi').hide();
		});

		} 

		function CloseMain() { 

			 if ($("#txtName").val() == "")
			 {
			  alert("İsim Boş Olamaz !!!");
			 }
			 else
			 {
				/*span içine text veri yazdırma*/
			$("#spanName").html($("#txtName").val());  
			
			$('div#MainScreen').hide(); 
					/*Divleri göster*/
			$(document).ready(function () {
			$('div#container').show();
			$('div#bilgi').show();
		});
			setTimeout(function(){ alert("Süre Doldu !!!"); window.location = "result.php?name=" + document.getElementById("spanName").innerHTML + "&score="  + document.getElementById("score").innerHTML + "&lang=tr"; }, 60000);
			 }
		} 
		</script> 
		<link rel="shortcut icon" href="http://projects.berksemerci.com/MColor/icon.ico">
	</head>  
	<body onload="ShowMain()">
		<table width="100%">
		<?php include_once("banner1.php") ?>
		<td width="50%">		   
			<div id="MainScreen" class="MainScreen">  
				<table align="center">
					<tr><td><p>Bir dakika içinde en çok puan yapmaya çalışın.</p></td></tr>
					<tr><td><a href="http://projects.berksemerci.com/MColor/"><img src="image/mcolor.png"></a><br></td></tr>
					<tr>
						<td>
							<div class="comment">
								<p>Sadece yan yana ve aynı renk olan kutular yok edilebilir.</p>
								<p>Yan yana kutuların yanında en az iki aynı renk olmalıdır.</p>
								<p>Bunlardan birini yok etmek için kutunun üzerine tıklayabilirsiniz.</p>
								<p>Her yanlış size eksi puan getirecektir..</p>
								<p>Nasıl oynanır : <a href="https://youtu.be/BL2GHjLQaIE">Öğretici Video</a></p>
							</div><br>
						</td>
					</tr>
					<tr><td>İsim : <input id="txtName" type="text" name="fname" />  
					<input type="submit" value="Oyunu Oyna" onclick="CloseMain()"/><br><br></td></tr>  
				</table>
				<table id="table1" align="center" width="100%" border="1"></table>
				<table id="table2" align="center" width="100%"></table>
				<div class="comment"><p>Oyun Geliştiricisi : <a href="http://berksemerci.com/">Berk Semerci</a></p></div>
				<form action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_top">
					<input type="hidden" name="cmd" value="_s-xclick">
					<input type="hidden" name="hosted_button_id" value="X8XW8WVNM8EP4">
					<input type="image" src="https://www.paypalobjects.com/en_US/GB/i/btn/btn_donateCC_LG.gif" border="0" name="submit" alt="PayPal – The safer, easier way to pay online.">
					<img alt="" border="0" src="https://www.paypalobjects.com/tr_TR/i/scr/pixel.gif" width="1" height="1">
				</form>
			</div>		 
			<div id="container">
				<div class="hud">
					<table width="100%">
						<tr>
							<form>
								<td align="left">İsim: <span id="spanName" name="name"></span></td>
								<td align="right">Puan: <span id="score" class="score" name="score">0</span></td>
							</form>
						</tr>
					</table>
				</div>
			</div>
			<div id="bilgi" class="comment">
				<p>Unutma her yanlış tıklama -1000 puan.</p>
				<p>Hepsi için sadece 1 dakika var. Dikkatli ol ;)</p>
				<p>Oyun Geliştiricisi : <a href="http://berksemerci.com/">Berk Semerci</a></p>
			</div>
		</td>
		<?php include_once("banner2.php") ?>
		<script src='http://cdnjs.cloudflare.com/ajax/libs/sketch.js/1.0.0/sketch.min.js'></script>
		<script src="js/index.js"></script>
		</table>    
	</body>
</html>
<?php	
}
if($DilSecim=="")
{
	header("Location: http://projects.berksemerci.com/MColor/");
}

?>