export const state = {
   cartFoods:[],
   favouriteFoods:[],
   addedFoodIds : new Set()
};

export const menu_el = document.querySelector(".menu");
export const close_menu_el = document.querySelector('.close_icon');
export const menu_canvas_el = document.querySelector('.menu_canvas');
export const overlay_el = document.querySelector('.overlay');
export const search_icon_el = document.querySelector('.search');
export const search_box_el = document.querySelector('.search_box');
export const product_grid_el = document.querySelector('.product_grid');
export const product_category_el = document.querySelectorAll('.category_item');
export const offer_select_el = document.querySelector('#offer_select');
export const offer_food_el = document.querySelector('.offer_food');
export const slider_container_el = document.querySelector('.slider_container');
export const slide_el = document.querySelector('.slide');
export const next_slide_el = document.querySelector('.slide_next');
export const message_el = document.querySelector('.message');
export const contact_form_el = document.querySelector('.contant_form');
export const cart_btm_el = document.querySelector('#cart_btn')
export const cart_canvas_el = document.querySelector('.cart_canvas');
export const close_cart_canvas_el = document.querySelector('#close_cart_canvas');
export const cart_food_grid_el = document.querySelector('#cart_canvas_food_grid');
export const checkout_price = document.querySelector("#checkout_price");
export const submit_checkout = document.querySelector('#submit_checkout');
export const favourite_btn_el = document.querySelector("#favourite");
export const modal_el = document.querySelector('.modal');
export const favourite_grid_el = document.querySelector('.favourite_foods_grid');
export const close_favourite_modal_el = document.querySelector('.favourite_close_icon');