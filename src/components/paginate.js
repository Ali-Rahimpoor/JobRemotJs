import {
  state,
  paginationBtnBackEl,
  paginationBtnNextEl,
  paginationEl,
  paginationNumberBackEl,
  paginationNumberNextEl,
  ITEM_PER_PAGE,
} from "../common.js";
import renderJobLists from "./renderJobLists.js";



const renderPaginateBtn = () => {
  // محاسبه تعداد کل صفحات
  const totalPages = Math.ceil((state.filteredJobs).length / ITEM_PER_PAGE);
  
  // مدیریت دکمه قبلی (Back)
  if (state.currentPage <= 1) {
    // اگر در صفحه اول هستیم، دکمه قبلی غیرفعال شود
    paginationBtnBackEl.classList.add("pagination__button--hidden");
    paginationBtnBackEl.disabled = true;
  } else {
    paginationBtnBackEl.classList.remove("pagination__button--hidden");
    paginationBtnBackEl.disabled = false;
  }
  
  // مدیریت دکمه بعدی (Next)
  if (state.currentPage >= totalPages) {
    // اگر در صفحه آخر هستیم، دکمه بعدی غیرفعال شود
    paginationBtnNextEl.classList.add("pagination__button--hidden");
    paginationBtnNextEl.disabled = true;
  } else {
    paginationBtnNextEl.classList.remove("pagination__button--hidden");
    paginationBtnNextEl.disabled = false;
  }
  
  // به روز رسانی شماره صفحات
  paginationNumberBackEl.textContent = state.currentPage;
  paginationNumberNextEl.textContent = state.currentPage + 1;
  
  // حذف focus از دکمه‌ها
  paginationBtnBackEl.blur();
  paginationBtnNextEl.blur();
}

const pagginateHandler = e =>{
   const clickedBtn = e.target.closest('.pagination__button');
   if(!clickedBtn) return;
   const nextPage = clickedBtn.className.includes('--next') ? true : false;
   if(nextPage){
      state.currentPage+=1;
   }else{
      state.currentPage-=1;
   }
   renderPaginateBtn();
   renderJobLists();
}



paginationEl.addEventListener('click',pagginateHandler);