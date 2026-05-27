<?php
function is_login(){
  if(isset($_SESSION['user'])) return true; else false;
}
function user_login($username,$password){
   $username = db_escape($username);
   $password = db_escape($password);
   $password = convert_hash_pass($password);
   $query = " SELECT * FROM user WHERE username = '$username' AND password ='$password'";
   $res = db_query($query);
   if($res && $res -> num_rows){
      return mysqli_fetch_assoc($res);
   }
   return false;
}
function convert_hash_pass($password){
   return md5($password);
}