import { menu_el,close_menu_el,menu_canvas_el} from "../common.js";
import overlay from "../helpers/overlay.js";
function openMenu(){
      menu_canvas_el.classList.add('opened');
   overlay();
   }
function closeMenu(){
   menu_canvas_el.classList.remove('opened');
   overlay('off');
}
menu_el.addEventListener('click',openMenu);
close_menu_el.addEventListener('click',closeMenu);