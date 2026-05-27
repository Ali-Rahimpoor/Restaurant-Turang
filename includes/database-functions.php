<?php
mysqli_report(MYSQLI_REPORT_ERROR);
$db = @mysqli_connect(DB_HOST,DB_USER,DB_PASSWORD,DB_NAME);
if(!$db){
   $db_error = mysqli_connect_error();
   file_put_contents('db-error.txt',
   date('Y-m-d H:i:s') . " =>" . $db_error . PHP_EOL,
   FILE_APPEND);
   include "db-error.php";
   exit;
}
function db(){
   global $db;
   return $db;
}
function db_escape($string){
   return mysqli_real_escape_string(db(),$string);
}
function db_query($sql){
   $res = @mysqli_query(db(),$sql);
   if($res){
      return $res;
   }
   db_log(mysqli_error(db()));
   return false;
}
function db_log($db_error){
   file_put_contents('db-error.txt',
   date('Y-m-d H:i:s') . '=>' . $db_error . PHP_EOL,FILE_APPEND);
}

function db_insert($tabel,$data){
   $cols = array_keys($data);
   $cols_sql = implode(', ',$cols);
   
   $vals = array_values($data);
   $new_data = [];
   foreach($vals as $val){
      if($val===NULL){
         $new_data[] = 'NULL';
      }else{
         $new_data[] = "'$val'";
      }
   }
   $vals_sql = implode(', ',$new_data);
   $sql = "INSERT INTO $tabel ( $cols_sql ) VALUES ( $vals_sql )";
   $result = @mysqli_query(db(),$sql);
   if(!$result){
      db_log(mysqli_error(db()));
      return false;
   }
   return mysqli_insert_id(db());
}