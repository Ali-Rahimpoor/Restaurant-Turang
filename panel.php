<?php include "partial/header.php";?>
<?php 
   if( !is_login() ){
      redirect(get_url('login.php'));
   }
?>
<div>
   <h1>پنل کاربری شما</h1>
   <a href="new.php">ثبت محصول</a>
</div>
