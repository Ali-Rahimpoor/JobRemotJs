import { FORBIDDENPATTERN } from "../common.js"
import renderError from "../components/renderError.js";
const validation = (input)=>{
   const patternMatch = FORBIDDENPATTERN.test(input);
   if(patternMatch){
      renderError('no number !');
      return;
   }
}

export default validation;