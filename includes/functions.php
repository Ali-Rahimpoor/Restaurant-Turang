<?php
function redirect($url){
   header("Location:".$url);
   exit;
}
function get_url($path=''){
   return SITE_URL . $path;
}
function uploadPhoto($photo){
   // photo => input -> name
   $targetDir = "public/uploads/";
   $targetFile = $targetDir . basename($_FILES[$photo]['name']);
   $imageFileType = strtolower(pathinfo($targetFile,PATHINFO_EXTENSION));
   $allowedTypes = ['jpg','jpeg','png','webp'];
   if(in_array($imageFileType,$allowedTypes)){
      if(move_uploaded_file($_FILES[$photo]['tmp_name'],$targetFile)){
         return $targetFile;
      }else{
         return "خطا در ذخیره فایل";
      }
   }else{
      echo "فرمت مجاز نیست";
   }
}
function checkStars($score){
   $fullStar = round($score);
   $emptyStar = 5 - $fullStar;
   $startHTML = '';
   for ($i = 0; $i < $fullStar; $i++){
      $startHTML .="<img src='http://localhost/resturant/public/img/fillstar.svg'>
      ";
   }
   for ($i =0;$i < $emptyStar;$i++){
      $startHTML .= "<img src='http://localhost/resturant/public/img/emptystar.svg'>";
   }
   return $startHTML;
}
function paginate_url($page,$params){
   $url = "?page=".$page;
   if(!empty($params)){
      $url .= "&". http_build_query($params);
   }
   return $url;
}