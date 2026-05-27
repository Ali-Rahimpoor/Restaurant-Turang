import { contact_form_el } from "../common.js";
import message from "../helpers/message.js";

const submit_btn_el = contact_form_el.querySelector('#contact_form_btn');
const user_name_el = contact_form_el.querySelector('#name');
// const user_phone_el = contact_form_el.querySelector('#phone');
// const user_message_el = contact_form_el.querySelector('#message');

submit_btn_el.addEventListener('click',e=>{
   e.preventDefault();
   if(user_name_el.value!==''){
   message(
      'info'
      ,`${user_name_el.value} عزیز !`
      ,`اطلاعات وارد شده با موفقیت ثبت شد`
         ,)
         }
})