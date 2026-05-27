<?php include "partial/header.php"; ?>
<?php 
$emsg = '';
$is_created=false;
    if(! is_login()){
        redirect(get_url('login.php'));
    }
    if( isset($_POST['submit'])){
        $name = isset($_POST['title']) ? $_POST['title'] : "";
        $des = isset($_POST['description']) ? $_POST['description'] : "";
        $score = isset($_POST['score']) ? $_POST['score'] : "";
        $price = isset($_POST['price']) ? $_POST['price'] : "";
        $sale_price = isset($_POST['sale_price']) ? $_POST['sale_price'] : "";
        $category = isset($_POST['category']) ? $_POST['category'] : "";
        $photo = '';
        if( isset($_FILES['thumbnail']) && $_FILES['thumbnail']['error'] == 0){
            $photo = uploadPhoto('thumbnail');
        }
        $food_id = db_insert('foods',[
            'title'=>$name,
            'description'=>$des,
            'score'=>$score,
            'photo'=>$photo,
            'price'=>$price,
            'sale_price'=>$sale_price,
            'category'=>$category
        ]);
        if($food_id){
            $is_created = true;
            }
        else{
            $emsg='مشکلی پیش آمد';
        }
        
    }
?>
    <div class="box-container">
        <header>
            <div class="title">
                <h1>
                        ثبت محصول
                    
</h1>
            </div>
        </header>
        <a href="http://localhost/resturant">لیست محصولات</a>
        <?php if($emsg): ?>
        <div class="message error">
            <?php echo $emsg; ?>
        </div>
        <?php endif; ?>
        
        <div class="message success">
        
        </div>
        

            <?php if($is_created):?>
            <div class='message success'>
                محصول با موفقیت ثبت شد
            </div>
            <?php endif; ?>
    
        <form action="" method='POST' enctype='multipart/form-data' id="product-register">
            <div class="form-right">
                <div class="form-group">
                    <label for="title">نام محصول</label>
                    <input value="" type="text" require name="title" id="title" class="form-control" placeholder="نام محصول">
                </div>
                <div class="form-group">
                    <label for="description">توضیحات</label>
                    <textarea value="" require rows="15" name="description" id="description" class="form-control" placeholder="توضیحات محصول"></textarea>
                </div>
            </div>
            <div class="form-side">
                <div class="form-group">
                    <label for="thumbnail">تصویر شاخص محصول</label>
                    <input require type="file" id="thumbnail" name="thumbnail" accept="image/jpeg,image/png">
                </div>
                
                <img src="./public/img/berger1.png"
                     alt="" class="thumbnail-preview">
                     <input type="hidden" name='thumbnail' value="">
                     
                <div class="form-group">
                    <label for="price">قیمت</label>
                    <input value="" require type="number" name="price" id="price" class="form-control" value="0" step="1">
                </div>
                <div class="form-group">
                    <label for="sale_price">قیمت فروش</label>
                    <input require type="number" value="" name="sale_price" id="sale_price" class="form-control" min="0" step="1" value="0">
                </div>
                <div class="form-group">
                    <label for="stock">امتیاز</label>
                    <input value="" type="number" name="score" id="stock" class="form-control" min="0" step="1" >
                </div>
                <div class="form-group">
                    <label for="status">دسته بندی</label>
                    <select name="category" id="status" class="form-control">
                        <option value="burger">برگر</option>
                        <option value="pizza">پیتزا</option>
                        <option value="chicken">مرغ</option>
                    </select>
                </div>
                <input type="hidden" name='product_id' value="">
                <button class="btn btn-primary w-100" name='submit'>
                ذخیره تغییرات
                </button>
            </div>
        </form>
    </div>
<?php include "partial/footer.php"; ?>