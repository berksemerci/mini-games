<?php
include ("ayar.php");

$sql = "SELECT * FROM game";
if ($result=mysqli_query($conn,$sql)) 
{
    $sayi=mysqli_num_rows($result);
}
        
echo <<<EOF
<div class="comment2">
EOF;
$geldigi_sayfa = $_SERVER['HTTP_REFERER']; 
	if($geldigi_sayfa=="http://projects.berksemerci.com/MColor/tr/"){
echo <<<EOF
		<p>Toplam Oyuncu : $sayi</p>
EOF;
	}
	else
	{
echo <<<EOF
		<p>Total Player : $sayi</p> 
EOF;
	}
echo <<<EOF
</div>
EOF;
mysqli_close($conn);
?>