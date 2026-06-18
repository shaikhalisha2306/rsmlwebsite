<?php

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST['name']);
    $number = htmlspecialchars($_POST['number']);
    $rating = htmlspecialchars($_POST['rating']);
    $comment = htmlspecialchars($_POST['comment']);

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "feedbackform";
  
$conn = new mysqli($servername,$username,$password,$dbname);

if($conn->connect_error){
    die("connection failed :" .$conn->connect_error);
}
$sql ="INSERT INTO feedback (name,number,rating,comment) VALUES (?,?,?,?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssis",$name,$number,$rating,$comment);
if($stmt->execute()){
    echo "<h1> Thank you for your feedback !</h1>";
    echo "<p> Your feedback has been recorded succesfully .</p>";
}
    elseif ($name=="" ||$number=="" || $comment==""){
         // alert("field are mendatory");
         echo " filed are mendatory";
    }
else{
    echo "<h1> ERROR,</h1> <p> Could  not submit from . Please tring again later . </p>";
}

$stmt->close();
$conn->close();
} else{
    echo "<h1>Invalid Access</h1.<p>this page only accessible through the feedback form </p>";

}

?>