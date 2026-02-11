import {
   spinnerJobDetailsEl,
   spinnerSearchEl
}
from '../common.js';

const renderSpinner = (spinner)=>{
   if(spinner==="search"){
      spinnerSearchEl.classList.toggle('spinner--visible');
   }else{
      spinnerJobDetailsEl.classList.toggle('spinner--visible');
   }
}

export default renderSpinner;