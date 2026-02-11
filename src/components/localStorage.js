import { state } from "../common.js";

const storageJobItems = localStorage.getItem('bookmark');

if(storageJobItems){
   state.bookmarkJobItem = JSON.parse(storageJobItems);
}