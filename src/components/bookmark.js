import {
  state,
  bookmarksBtnEl,
  jobDetailsEl,
  jobListBookmarksEl,
} from "../common.js";
import { getData } from "../helpers/api.js";
import renderBookmarkedJobs from "./renderBookmarkedJobs.js";

const mouseEnterHandler = (e) => {
  bookmarksBtnEl.classList.add("bookmarks-btn--active");
  jobListBookmarksEl.classList.add("job-list--visible");
  renderBookmarkedJobs();
};

const mouseLeaveHandler = (e) => {
  bookmarksBtnEl.classList.remove("bookmarks-btn--active");
  jobListBookmarksEl.classList.remove("job-list--visible");
};

const findJob = (id) => {
  const data = getData();
  return data.find((i) => i.id == id);
};
const clickHandler = (e) => {
  if (e.target.classList.contains("bookmark")) {
    const jobId = state.activeJobId;
    const bookmarkedJobItem = findJob(jobId);

    state.bookmarkJobItem.push(bookmarkedJobItem);
    localStorage.setItem('bookmark',JSON.stringify(state.bookmarkJobItem));
    document
      .querySelector(".job-info__bookmark-icon")
      .classList.toggle("job-info__bookmark-icon--bookmarked");
  }
};

jobDetailsEl.addEventListener("click", clickHandler);
bookmarksBtnEl.addEventListener("mouseenter", mouseEnterHandler);
bookmarksBtnEl.addEventListener("mouseleave", mouseLeaveHandler);
