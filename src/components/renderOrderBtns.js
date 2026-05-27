import message from "../helpers/message.js";
import { foodItems } from "../../server/db.js";
import { state } from "../common.js";
import { renderCart } from "./cart.js";
import { renderCheckout } from "./checkout.js";

const handleAddToCartClick = (event) => {
  
  const orderBtn = event.currentTarget;
  const foodId = orderBtn.getAttribute('foodId');
  
  const foodOrderd = foodItems.find(food => food.id == foodId);

  if (!foodOrderd) {
    console.error(`Food with ID ${foodId} not found in foodItems.`);
    return;
  }
  if (state.addedFoodIds.has(foodId)) {
    message('error', 'این غذا اضافه شده', 'غذا مورد نظر قبلاً به سبد خرید شما اضافه شده است.');
    return;
  }
  
  state.cartFoods.push({ ...foodOrderd, count: 1 });
  state.addedFoodIds.add(foodId);

  message('', 'غذا به سبد خرید اضافه شد', 'غذا مورد نظر به سبد خرید شما اضافه شد');

  renderCart();
  renderCheckout();
};

export const renderBtns = () => {
  const order_btns_el = document.querySelectorAll('.add_food_to_cart');
  order_btns_el.forEach(orderBtn => {
    orderBtn.removeEventListener('click', handleAddToCartClick);
    orderBtn.addEventListener('click', handleAddToCartClick);
  });
};