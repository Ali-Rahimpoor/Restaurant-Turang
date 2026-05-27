import { slider_container_el } from "../common.js";
import { generateStars } from "../helpers/generateStar.js";

const renderSlider = (slides_items, currentSlide, itemsPerPage) => {
  slider_container_el.innerHTML = '';

  const startItemIndex = currentSlide * itemsPerPage;
  const endItemIndex = (currentSlide + 1) * itemsPerPage;

  const itemsToRender = slides_items.slice(startItemIndex, endItemIndex);

  itemsToRender.forEach(food => {
    const newSlide = `
      <div class="slide">
        <div class="slide_img">
          <img src="${food.img_url}" alt="${food.name}">
        </div>
        <div class="slide_content">
          <span class="slide_food_name">${food.name}</span>
            <span class='food_score_text'>امتیاز <span>${food.score}</span> از 5</span>
          <div class="slide_food_score_box">
            <div class="slide_food_score">
              ${generateStars(food.score)}
            </div>
          </div>
        </div>
        <div class="slide_bootom">
          <div class="product_price">
            <div class="real_price">
              <span class="real_price_span">${food.real_price}،000</span>
              <span class="off_precnage">${Math.round(((food.real_price - food.off_price) / food.real_price) * 100)}%</span>
            </div>
            <div class="off_price">
              <span class="off_price_span">${food.off_price}،000</span>
              <span class="tooman">تومان</span>
            </div>
          </div>
          <button foodId='${food.id}' class="food_order add_food_to_cart">ثبت سفارش</button>
        </div>
      </div>
    `;
    slider_container_el.insertAdjacentHTML('beforeend', newSlide);
  });
};

export default renderSlider;
