
<?php
/*
* @var -> $food
**/
?>
<div class="product">
          <div class="product_top">
              <div class="product_img">
                  <img src="<?php echo SITE_URL .$food['photo'];?>" alt="<?php $food['title']; ?>">
              </div>
              <div class="product_content">
                  <h3 class="product_name"><?php echo $food['title'] ?></h3>
                  <div class="product_score_box">
                      <span class="product_score_text">امتیاز <?php echo $food['score'] ?> از 5</span>
                      <div class="product_score">
                          <?php echo checkStars($food['score']); ?>
                      </div>
                  </div>
                  <span class="product_comments" data-food-id="${foodItem.id}">مشاهده نظرات
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18">
                      <path d="M12,2C6.477,2,2,6.477,2,12c0,1.592,0.382,3.091,1.043,4.427l-1.005,4.019c-0.229,0.915,0.6,1.745,1.516,1.516 l4.019-1.005C8.909,21.618,10.408,22,12,22c5.523,0,10-4.477,10-10C22,6.477,17.523,2,12,2z" opacity=".35" fill="#333"/>
                      <path d="M15,11H9c-0.553,0-1-0.448-1-1s0.447-1,1-1h6c0.553,0,1,0.448,1,1S15.553,11,15,11z" fill="#fff"/>
                      <path d="M13,15H9c-0.553,0-1-0.448-1-1s0.447-1,1-1h4c0.553,0,1,0.448,1,1S13.553,15,13,15z" fill="#fff"/>
                    </svg>
                  </span>
              </div>
          </div>
          <hr class="product_hr">
          <div class="product_bottom">
            <div class='flex_for_favourite'>
              <button foodId='${foodItem.id}' class="add_food_to_cart order_product">ثبت سفارش</button>
              <form action="" method='POST'>
                <button name='delete' value='<?php echo $food['ID']; ?>'>
                   <img class='add_to_favourite' src='<?php echo SITE_URL . "public/img/heart.svg" ?>' />
                </button>
              </form>
              
            </div>
              <div class="product_price">
                  <div class="real_price">
                      <span class="real_price_span"><?php echo $food['price']; ?>،000</span>
                      <span class="off_precnage"><?php echo $food['discount_percent']?>%</span>
                  </div>
                  <div class="off_price">
                      <span class="off_price_span"><?php echo $food['sale_price'] ?>،000</span>
                      <span class="tooman">تومان</span>
                  </div>
              </div>
          </div>
      </div>