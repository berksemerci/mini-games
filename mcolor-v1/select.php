<?php
include ("ayar.php");

$sql="select * from game order by score desc limit 5";
$sorgu=mysqli_query($conn,$sql);
       
echo <<<EOF
<tr>
  <br><br><td colspan="2"><b>M-COLOR - TOP 5</b></td>
  </tr>
  <tr>
  <td width="60%"><b>Name</b></td>
  <td width="30%"><b>Score</b></td>
  </tr>
EOF;
		   
    while($oku=mysqli_fetch_array($sorgu))
    {
        $name = $oku['name'];
        $score = $oku['score'];
		
		echo <<<EOF
		<tr>
  <td>$name</td>
  <td>$score</td>
  </tr>
EOF;
   
    }
mysqli_close($conn);

?>