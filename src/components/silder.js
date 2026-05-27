import { slider_container_el, slide_el, next_slide_el } from "../common.js";
import { foodItems } from "../../server/db.js";
import renderSlider from "./renderSlider.js";
import { renderBtns } from "./renderOrderBtns.js";
// تعریف متغیرها در scope global
let currentSlide = 0;
let intervalId;

document.addEventListener('DOMContentLoaded',()=>{
    const slides_items = foodItems.filter(item => item.slide === 'yes');
    const itemsPerPage = 2;

    renderSlider(slides_items, currentSlide, itemsPerPage);
    renderBtns();

    function nextSlide() {
      currentSlide = (currentSlide + 1) % Math.ceil(slides_items.length / itemsPerPage);
      renderSlider(slides_items, currentSlide, itemsPerPage);
      renderBtns();
    }

    // اضافه کردن listener به element
    next_slide_el.addEventListener('click', nextSlide);

    function startAutoSlide() {
      intervalId = setInterval(nextSlide, 5000);
    }

    window.addEventListener('beforeunload', () => {
      clearInterval(intervalId);
    });

    startAutoSlide();

    let timeoutId;

    // مدیریت intervalId هنگام hover روی slider
    slider_container_el.addEventListener('mouseover', () => {
      clearInterval(intervalId);
    });

    slider_container_el.addEventListener('mouseout', () => {
      // تنظیم timeout برای شروع مجدد intervalId
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        startAutoSlide();
      }, 3000);
    });
});
