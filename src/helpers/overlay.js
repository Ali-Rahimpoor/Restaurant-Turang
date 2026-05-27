import { cart_canvas_el, menu_canvas_el, modal_el, overlay_el, search_box_el } from "../common.js"
const overlay = (overlay_type='open')=>{
   if(overlay_type==='open'){
      overlay_el.classList.add('on');
      overlay_el.classList.remove('off');
   }else{
       overlay_el.classList.add('off');
      overlay_el.classList.remove('on');
   }
}
overlay_el.addEventListener('click',()=>{
       overlay_el.classList.add('off');
      overlay_el.classList.remove('on');
      search_box_el.classList.remove('open');
      menu_canvas_el.classList.remove('opened');
      cart_canvas_el.classList.remove('active');
      modal_el.classList.remove('open');
})

export default overlay;