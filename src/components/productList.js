import { product_category_el} from "../common.js";
import { foodItems } from "../../server/db.js";
import  renderFood  from "./renderFood.js";
import { renderBtns } from "./renderOrderBtns.js";
import { renderCheckout } from "./checkout.js";

// First Food
let categoryValue ='burger';
let filteredFoods = filterFood(categoryValue);
renderFood(filteredFoods);
renderBtns();

product_category_el.forEach(el => {
        el.addEventListener('click', () => {
            product_category_el.forEach(el2=>{
               el2.classList.remove('active')
            })
            el.classList.add('active')
            categoryValue = el.getAttribute('value');
            filteredFoods = filterFood(categoryValue)
            renderFood(filteredFoods);
            renderBtns();
            renderCheckout();
        });
});

function filterFood(categoryValue) {
    if (!categoryValue || categoryValue ==='') {
        return foodItems;
    }
    return foodItems.filter(foodItem => {
        return categoryValue.includes(foodItem.category);
    });
}