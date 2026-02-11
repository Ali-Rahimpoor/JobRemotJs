import { jobDetailsContentEl, searchFormEl, searchInputEl,state } from "../common.js";
import validation from "../helpers/validation.js";
import { getData } from "../helpers/api.js";
import renderSpinner from "./renderSpinner.js";
import renderJobLists from "./renderJobLists.js";
const clickSearch = e =>{
  jobDetailsContentEl.textContent='';
   e.preventDefault();
   const searchText = searchInputEl.value.trim();
   validation(searchText);
   searchInputEl.blur();
   renderSpinner('search');
  state.searchJobItems = getData();
  setTimeout(()=>{
  renderSpinner('search');
  renderJobLists();
  },500);
}


searchFormEl.addEventListener('submit',clickSearch);
document.addEventListener('keydown',e=>{
  if(e.key ==="Enter"){
    searchFormEl.submit();
  }
} );

