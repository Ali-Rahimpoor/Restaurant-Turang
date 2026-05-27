import { cart_btm_el,cart_canvas_el,cart_food_grid_el,close_cart_canvas_el, state } from "../common.js";
import overlay from "../helpers/overlay.js";
import { renderCheckout } from "./checkout.js";


export function renderCart() {
  if (state.cartFoods.length === 0) {
    cart_food_grid_el.innerHTML = `<div class="cart_empty">
            <div class="cart_empty_img">
               <img src="./public/img/cart-empty.png" alt="">
               </div>
               <p class="cart-empty_title">سبد خرید شما خالی است!</p>
               <p class="cart-empty_text">غذایی سفارش داده نشده است...</p>
         </div >`;
  } else {
   cart_food_grid_el.innerHTML='';
   state.cartFoods.forEach(cartFood=>{
      const foodHTML=`
      <div class="product">
               <button foodId='${cartFood.id}' class="cancel_icon">
                  <img src="./public/img/close.svg" alt="">
               </button>
          <div class="product_top">
              <div class="product_img">
                  <img src="${cartFood.img_url}" alt="${cartFood.name}">
              </div>
              <div class="product_content">
                  <span class="product_name">${cartFood.name}</span>
                  <div class="product_score_box">
                      <span class="product_score_text">امتیاز ${cartFood.score} از 5</span>
                  </div>
              </div>
          </div>
          <hr class="product_hr">
          <div class="product_bottom">
              <div class="count_food">
               <span class="food_count">${cartFood.count}</span>
               <div class="count_icons">
                  <img foodId='${cartFood.id}' class="up" src="./public/img/chevron2.svg" alt="">
                  <img foodId='${cartFood.id}' class="down" src="./public/img/chevron2.svg" alt="">
               </div>
              </div>
              <div class="product_price">
                  <div class="off_price">
                      <span class="off_price_span">${cartFood.off_price}،000</span>
                      <span class="tooman">تومان</span>
                  </div>
              </div>
          </div>
            </div>
      `;
      cart_food_grid_el.insertAdjacentHTML('beforeend',foodHTML);
   })
   const cancel_btns_el = document.querySelectorAll('.cancel_icon');
  cancel_btns_el.forEach(cancelBtn=>{
  cancelBtn.addEventListener('click',()=>{
    const foodId = cancelBtn.getAttribute('foodId');
    const canceledFoodId = state.cartFoods.find(food=>food.id==foodId).id;
    let indexToDelete = state.cartFoods.findIndex(food=>food.id===canceledFoodId)
    if(indexToDelete !==-1){
      state.cartFoods.splice(indexToDelete,1);
    }
    localStorage.setItem('cartFood',JSON.stringify(state.cartFoods));
    renderCart();
    renderCheckout();
  })
})

  const up_el = document.querySelectorAll('.up');
  up_el.forEach(upBtn=>{
    upBtn.addEventListener('click',(e)=>{
      const foodId = e.target.getAttribute('foodId');
      const cartFood = state.cartFoods.find(food=>food.id==foodId);
      cartFood.count++;
      renderCart();
      renderCheckout();
    })
  })

  const down_el = document.querySelectorAll('.down');
  down_el.forEach(downBtn=>{
    downBtn.addEventListener('click',e=>{
      const foodId = e.target.getAttribute('foodId');
      const cartFood = state.cartFoods.find(food=>food.id == foodId);
      if(cartFood.count > 1){
        cartFood.count--;
      }else{
         const canceledFoodId = state.cartFoods.find(food=>food.id==foodId).id;
    let indexToDelete = state.cartFoods.findIndex(food=>food.id===canceledFoodId)
    if(indexToDelete !==-1){
      state.cartFoods.splice(indexToDelete,1);
    }
      }
      renderCart();
      renderCheckout();
    })
  })

  }
}
renderCart();
renderCheckout();

cart_btm_el.addEventListener('click', () => {
  cart_canvas_el.classList.add('active');
  overlay();
});

close_cart_canvas_el.addEventListener('click', () => {
  cart_canvas_el.classList.remove('active');
  overlay('off');
});


