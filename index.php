<?php include "partial/header.php"; ?>
<?php  

   $dmsg='';
   if(isset($_GET['deleted']) && $_GET['deleted'] =='true'){
      $dmsg='غذا مورد نظر حذف شد !';
   }
   $perpage=2;
   $page = isset($_GET['page']) ? $_GET['page'] : 1;
   $offset = ($page - 1) * $perpage;
   $where = " 1 = 1 ";
   $params=[];
   if (isset($_GET['category'])){
      $category = $_GET['category'];
      $where .= " AND category = '$category' ";
      $params['category']=$category;
   }
   $foods_sql = "SELECT *,(CEIL((price-sale_price)/price*100)) as discount_percent FROM foods WHERE $where  LIMIT $perpage OFFSET $offset";
   // print_r($foods_sql);exit;
   $res = db_query($foods_sql);
   if($res){
     $data = mysqli_fetch_all($res,MYSQLI_ASSOC);
     $count_query = "SELECT COUNT(*) as count FROM foods WHERE $where";
     $count_res = db_query($count_query);
     if($count_res){
      $row = mysqli_fetch_assoc($count_res);
      $count_res = (int) $row['count'];
      $total_page = ceil($count_res/$perpage);
     }
   }
   if(isset($_POST['delete'])){
      $id = $_POST['delete'];
      $sql = "DELETE FROM foods WHERE ID = $id";
      $res = mysqli_query(db(),$sql);
      if($res){
         redirect(get_url('index.php?deleted=true'));
      }else{
         return false;
      }
   }
   
?>
   <main>
      <section class="hero">
         <div class="content">
         <h1>کافه رستوران ترنج تجربه ای به یاد ماندنی</h1>
         <button class="food_order"><a href="panel.php">پنل ادمین</a></button>
         <span>سفارش میپذیریم</span>
         </div>
         <img class="absolute_pizza" src="./public/img/pizza.png" alt="">
         <img class="absolute_leaft_right" src="./public/img/leaf.svg" alt="">
         <img class="absolute_leaft_left" src="./public/img/leaf.svg" alt="">
      </section>
      <section id="menu" class="products">
         <div class="flex">
         <h2 style="padding-right:20px;">منو سفارش غذا</h2>
            
         <form class='product_category' action="" method='GET'>
            <button name='category' value='pizza' class='category' >پیتزا</button>
            <button name='category' value='burger' class='category' >برگر</button>
            <button name='category' value='chicken' class='category' >مرغ</button>
         </form>
      
         </div>
         <?php if($data):?>
            <?php if($dmsg): ?>
            <div>
               <?php echo $dmsg; ?>
            </div>
            <?php endif; ?>
         <div class="product_grid">
            <?php foreach ($data as $food): ?>
               <?php include "partial/foodCart.php"; ?>
            <?php endforeach; ?>
         </div>
         <?php else: ?>
            <div>
               <h3>محتوایی یافت نشد</h3>
            </div>
         <?php endif;?>            
         <div class=''>
            <?php for($i=1;$i<=$total_page;$i++): ?>
               <a href="<?php echo paginate_url($i,$params) ?>"><?php echo $i; ?></a>
            <?php endfor; ?>
         </div>
      </section>
      <section class="contact">
         <h2>با ما در ارتباط باشید.</h2>
         <form class="contant_form">
            <div class="input_container">
            <label for="name">نام و نام خانوادگی:</label>
            <input 
            type="text" 
            placeholder="علی رحیم پور" 
            name="name"
            id="name"
            required
            >
            </div>
            <div class="input_container">
               <label for="phone">شماره تماس:</label>
            <input 
            dir="ltr"
            type="text" 
            id="phone"
            placeholder="0939 ..."
            name="phone"
            required
            >
            </div>
            <div class="input_container">
               <label for="message">موضوع پیام:</label>
            <textarea 
            name="message"
            placeholder="متن پیام را وارد کنید"
            id="message"
            rows="3"
            required
            ></textarea>
            </div>
            
            <button id="contact_form_btn" class="contant_form_btn" >ارسال پیام</button>
         </form>
      </section>
      
   </main>
<?php include "partial/footer.php"; ?>      