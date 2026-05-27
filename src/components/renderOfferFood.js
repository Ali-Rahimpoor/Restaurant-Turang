import { offer_food_el } from "../common.js";
import { generateStars } from "../helpers/generateStar.js";
const renderOfferFood=(offerFood)=>{
   offer_food_el.innerHTML='';
   const offerFoodHtml=`
         <div class="offer_food_img">
               <img src="${offerFood.img_url}" alt="${offerFood.name}">
            </div>
            <div class="flex">
               <div class="food_content">
                  <span class="food_name">${offerFood.name}</span>
                    <button foodId='${offerFood.id}' class="food_order add_food_to_cart">سفارش محصول</button>
               </div>
            
            <div class="food_price_box">
               <div class="real_price_box">
                  <span class="real_price">${offerFood.real_price}،000</span>
                  <span class="off_precnage">${Math.round(((offerFood.real_price-offerFood.off_price)/offerFood.real_price)*100)}%</span>
               </div>
               <div class="off_price_box">
                  <span class="off_price">${offerFood.off_price}،000</span>
                  <span class="tooman">تومان</span>
               </div>
            </div>
            </div>
            <div class="food_score_box">
               <div class="food_score">
                  ${generateStars(offerFood.score)}
               </div>
               <span class='food_score_text'>امتیاز <span>${offerFood.score}</span> از 5</span>
            </div>
          `;
         offer_food_el.insertAdjacentHTML('beforeend',offerFoodHtml);
}  
export default renderOfferFood;