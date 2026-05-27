import { search_icon_el, search_box_el } from "../common.js";
import overlay from "../helpers/overlay.js";
import { foodItems } from "../../server/db.js";
import renderSearchedFoods from "./renderSearchedFoods.js";

function openSearchBox() {
  search_box_el.classList.add('open');
  overlay();
}

const search_input = search_box_el.querySelector('.search_input');
const search_foods_grid = search_box_el.querySelector('.searched_foods_grid')
function filteringFood(searchTerm) {
  if (!searchTerm) {
    return 'no';
  }

  return foodItems.filter(food => {
    
    const hasMatchingTerm = food.searchTerm && food.searchTerm.some(term => term.includes(searchTerm.toLowerCase())) || food.name.includes(searchTerm);
    

    return hasMatchingTerm;
  });
}

search_icon_el.addEventListener('click', openSearchBox);
search_input.addEventListener('input', () => {
  const searchTerm = search_input.value.trim();
  const filteredFoods = filteringFood(searchTerm);
  renderSearchedFoods(filteredFoods,search_foods_grid);
});
