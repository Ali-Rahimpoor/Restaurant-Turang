import {
   state
} from "../common.js";

const favouriteFoodStorage = localStorage.getItem('favouriteFood');
// const cartFoodStorage = localStorage.getItem('cartFood');
if(favouriteFoodStorage){
   state.favouriteFoods = JSON.parse(favouriteFoodStorage);
}
// if(cartFoodStorage){
//    state.cartFoods = JSON.parse(cartFoodStorage);
// }