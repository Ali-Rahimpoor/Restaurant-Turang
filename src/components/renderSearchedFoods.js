import { generateStars } from "../helpers/generateStar.js";
import { renderBtns } from "./renderOrderBtns.js";
const renderSearchedFoods=(filteredFood,search_foods_grid)=>{
search_foods_grid.innerHTML='';
if(filteredFood?.length==0){
   search_foods_grid.innerHTML=`
   <div class="cart_empty">
            <div class="cart_empty_img">
               <img src="./public/img/cart-empty.png" alt="">
               </div>
               <p class="cart-empty_title">غدایی پیدا نشد !</p>
         </div >
   `
    return;
}
if(filteredFood=='no'){
    search_foods_grid.innerHTML=`
    <div class="cart_empty">
            <div class="cart_empty_img">
               <img src="./public/img/cart-empty.png" alt="">
               </div>
               <p class="cart-empty_title">جستجو غذا مورد نظر</p>
         </div >
    `
    return;
}
if(filteredFood.length > 0){
filteredFood.forEach(foodItem => {
                const foodHtml = `
      <div class="product">
          <div class="product_top">
              <div class="product_img">
                  <img src="${foodItem.img_url}" alt="${foodItem.name}">
              </div>
              <div class="product_content">
                  <h3 class="product_name">${foodItem.name}</h3>
                  <div class="product_score_box">
                      <span class="product_score_text">امتیاز ${foodItem.score} از 5</span>
                      <div class="product_score">
                          ${generateStars(foodItem.score)}
                      </div>
                  </div>
                  
              </div>
          </div>
          <hr class="product_hr">
          <div class="product_bottom">
              <button foodId='${foodItem.id}' class="add_food_to_cart order_product">ثبت سفارش</button>
              <div class="product_price">
                  <div class="real_price">
                      <span class="real_price_span">${foodItem.real_price}،000</span>
                      <span class="off_precnage">${Math.round(((foodItem.real_price - foodItem.off_price) / foodItem.real_price) * 100)}%</span>
                  </div>
                  <div class="off_price">
                      <span class="off_price_span">${foodItem.off_price}،000</span>
                      <span class="tooman">تومان</span>
                  </div>
              </div>
          </div>
      </div>
      `;
search_foods_grid.insertAdjacentHTML('beforeend', foodHtml);
});
renderBtns();
}
}

export default renderSearchedFoods;