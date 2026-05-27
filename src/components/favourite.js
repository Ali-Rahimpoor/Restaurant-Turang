import { state,favourite_btn_el,favourite_grid_el,close_favourite_modal_el,modal_el } from "../common.js";
import overlay from '../helpers/overlay.js'
import {foodItems} from "../../server/db.js";
import { generateStars } from "../helpers/generateStar.js";
import { renderBtns } from "./renderOrderBtns.js";



function openModal(){
   modal_el.classList.add('open');
   overlay();
   renderFavouritesFoods();
}
function closeModal(){
   modal_el.classList.remove('open');
   overlay('off');
}

function renderFavouritesFoods(){
   if(state.favouriteFoods.length===0){
      favourite_grid_el.innerHTML=`
            <div class="favourite_empty">
         <div class="favourite_empty">
            <div class="favourite_empty_img">
               <img src="./public/img/cart-empty.png" alt="">
               </div>
               <p class="favourite-empty_title">لیست علاقه مندی خالیه</p>
         </div >
            </div>
      `;
   }else{
      favourite_grid_el.innerHTML='';
      state.favouriteFoods.forEach(foodItem=>{
         const foodHTML = `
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
         favourite_grid_el.insertAdjacentHTML('beforeend',foodHTML);
      })
      renderBtns();
   }
}


 export function renderFavouritesFoodsBtns(){
   const favouriteHearts_el = document.querySelectorAll('.add_to_favourite');
   favouriteHearts_el.forEach(favouriteHeart_el=>{
      favouriteHeart_el.addEventListener('click',()=>{
         const foodId = favouriteHeart_el.getAttribute('foodId');
         const foodFavourite = foodItems.find(food=>food.id==foodId);


         let foodAlreadyFavourited = false;
    for (let i = 0; i < state.favouriteFoods.length; i++) {
      if (state.favouriteFoods[i].id === foodFavourite.id) {
        foodAlreadyFavourited = true;
        break;
      }
    }
    if (foodAlreadyFavourited) {
        let indexToDelete = state.favouriteFoods.findIndex(food=>food.id==foodId)
            if(indexToDelete !==-1){
               state.favouriteFoods.splice(indexToDelete,1);
               favouriteHeart_el.src='/public/img/heart.svg'
            }
    }else{
         state.favouriteFoods.push(foodFavourite);
         favouriteHeart_el.src='/public/img/fillHeart.svg';
            }
         localStorage.setItem('favouriteFood',JSON.stringify(state.favouriteFoods));
     
      })
   })
}






close_favourite_modal_el.addEventListener('click',closeModal);
favourite_btn_el.addEventListener('click',openModal);