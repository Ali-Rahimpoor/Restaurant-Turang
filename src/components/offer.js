import { offer_select_el} from "../common.js";
import { foodItems } from "../../server/db.js";
import renderOfferFood from "./renderOfferFood.js";
import { renderBtns } from "./renderOrderBtns.js";

let offerFood = foodItems.find(item=>item.chif_offer==='yes');
renderOfferFood(offerFood);
renderBtns();
offer_select_el.addEventListener('change',(e)=>{
   if(e.target.value==='chif_select'){
      const offerFood = foodItems.find(item=>item.chif_offer==='yes');
      renderOfferFood(offerFood);
   }
   if(e.target.value==='high_price'){
      const offerFood = foodItems.sort((a,b)=>b.off_price - a.off_price)[0];
      renderOfferFood(offerFood);
   }
   if(e.target.value==='low_price'){
      const offerFood = foodItems.sort((a,b)=> a.off_price - b.off_price)[0];
      renderOfferFood(offerFood);
   }
   if(e.target.value==='sale'){
      const offerFood = foodItems.sort((a,b)=> Math.round(((b.real_price-b.off_price)/b.real_price)*100) - Math.round(((a.real_price-a.off_price)/a.real_price)*100))[0];
      renderOfferFood(offerFood);
   }
   renderBtns();
})