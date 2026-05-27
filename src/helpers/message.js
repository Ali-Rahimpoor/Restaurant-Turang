import { message_el } from "../common.js";

const message = (messageType='info', messageTitle, messageText, duration = 3000) => {
   if(messageType==='error'){
        const messageHTML =`
         <div class="message_container error">
         <div class="message_icon">
         <img src="../../public/img/error.svg" alt="${messageTitle}">
      </div>
      <div class="message_content">
      <span class="message_title">${messageTitle}</span>
      <span class="message_text">
         ${messageText}
      </span>
      </div>
      <button class="message_submit">فهمیدم</button>
      </div>
      <progress value="0" id="message-progress"></progress>`; // ID اضافه شد
      message_el.insertAdjacentHTML('beforeend', messageHTML);
      message_el.classList.add('active');

      let progressElement = message_el.querySelector('#message-progress'); // انتخاب المان progress

      let startTime = Date.now();

      let intervalId = setInterval(() => {
          let elapsedTime = Date.now() - startTime;
          let progress = Math.min(elapsedTime / duration, 1); // مقدار بین 0 و 1
          progressElement.value = progress;
      }, 20); 
       const btn = message_el.querySelector('.message_submit');
       btn.addEventListener('click',closeMessage);
      setTimeout(() => {
      closeMessage();
      }, duration);
      function closeMessage(){
          clearInterval(intervalId);
          message_el.classList.remove('active');
          message_el.innerHTML = '';
   }
   }
   else{
      const messageHTML =`
         <div class="message_container">
         <div class="message_icon">
         <img src="../../public/img/information.svg" alt="${messageTitle}">
      </div>
      <div class="message_content">
      <span class="message_title">${messageTitle}</span>
      <span class="message_text">
         ${messageText}
      </span>
      </div>
      <button class="message_submit">فهمیدم</button>
      </div>
      <progress value="0" id="message-progress"></progress>`; // ID اضافه شد
      message_el.insertAdjacentHTML('beforeend', messageHTML);
      message_el.classList.add('active');

      let progressElement = message_el.querySelector('#message-progress'); // انتخاب المان progress

      let startTime = Date.now();

      let intervalId = setInterval(() => {
          let elapsedTime = Date.now() - startTime;
          let progress = Math.min(elapsedTime / duration, 1); // مقدار بین 0 و 1
          progressElement.value = progress;
      }, 20); 
       const btn = message_el.querySelector('.message_submit');
       btn.addEventListener('click',closeMessage);
      setTimeout(() => {
      closeMessage();
      }, duration);
      function closeMessage(){
          clearInterval(intervalId);
          message_el.classList.remove('active');
          message_el.innerHTML = '';
   }
   }
}

export default message;
