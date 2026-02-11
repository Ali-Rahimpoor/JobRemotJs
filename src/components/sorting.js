import {
  jobListSearchEl,
  sortingBtnRecentEl,
  sortingBtnRelevantEl,
  sortingEl,
  state,
} from "../common.js";
import renderJobLists from "./renderJobLists.js";

const clickHandler = (e) => {
  if (jobListSearchEl.textContent == "") return;
  const clickedBtn = e.target.closest(".sorting__button");
  if (!clickedBtn) return;
  const recent = clickedBtn.className.includes("--recent") ? true : false;
  if (recent) {
    state.searchJobItems.sort((a, b) => {
      return a.daysAgo - b.daysAgo;
    });
    sortingBtnRecentEl.classList.add("sorting__button--active");
    sortingBtnRelevantEl.classList.remove("sorting__button--active");
  } else {
    state.searchJobItems.sort((a, b) => {
      return b.daysAgo - a.daysAgo;
    });

    sortingBtnRecentEl.classList.remove("sorting__button--active");
    sortingBtnRelevantEl.classList.add("sorting__button--active");
  }
  renderJobLists();
};

sortingEl.addEventListener("click", clickHandler);
