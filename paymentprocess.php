<?php
// echo("ok");

$qty = $_GET["q"];

$order_id  = uniqid();
$item = "camera";
$amount = "1000";
$fname = "alex";
$lname = "fernando";
$mobile = "0778594346";
$address = "colombo 07";
$city = "galle";
$email = "alexgmail.com";
$currency= "LKR";

$merchant_id = "1227167";
$merchant_secret = "MTAzMjg2MzIwOTI2NjM3NjE0NjU0MjczMDM1MDYxMzQ1NDY5MzI1OA==";

//payher hash payment
$hash = strtoupper(
    md5(
        $merchant_id . 
        $order_id . 
        number_format($amount, 2, '.', '') . 
        $currency .  
        strtoupper(md5($merchant_secret)) 
    ) 
);

//create an array and add the data
$array["id"] = $order_id;
$array["item"] = $item;
$array["amount"] = $amount;
$array["fname"] = $fname;
$array["lname"] = $lname;
$array["mobile"] = $mobile;
$array["address"] = $address;
$array["city"] = $city;
$array["email"] = $email;

$array["hash"] = $hash;

//card response fo js
echo json_encode($array);
?>