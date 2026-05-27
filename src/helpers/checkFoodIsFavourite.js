import { foodItems } from "../../server/db.js"
import { state } from "../common.js";
export const checkFoodIsFavourite=(foodId)=>{
   const foodFavourite = foodItems.find(food=>food.id==foodId);

          let foodAlreadyFavourited = false;
       for (let i = 0; i < state.favouriteFoods.length; i++) {
         if (state.favouriteFoods[i].id === foodFavourite.id) {
           foodAlreadyFavourited = true;
           break;
         }
       }
       if (foodAlreadyFavourited) {
           let index = state.favouriteFoods.findIndex(food=>food.id==foodId)
               if(index !==-1){
                   return '/public/img/fillHeart.svg';
               }
       }else{
                   return '/public/img/heart.svg';
               }
}

// Return img src