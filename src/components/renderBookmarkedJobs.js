import {state,jobListBookmarksEl} from '../common.js'

const renderBookmarkedJobs = () =>{
jobListBookmarksEl.innerHTML='';

state.bookmarkJobItem.forEach((jobItem) => {
    const jobItemHtml = `
           <li class="job-item">
        <a class="job-item__link" id="${jobItem.id}">
          <div class="job-item__badge">${jobItem.badgeLetters}</div>
          <div class="job-item__middle">
            <h3 class="third-heading">${jobItem.title}</h3>
            <p class="job-item__company">${jobItem.company}</p>
            <div class="job-item__extras">
              <p class="job-item__extra"><i class="fa-solid fa-clock job-item__extra-icon"></i>${jobItem.duration}</p>
              <p class="job-item__extra"><i class="fa-solid fa-money-bill job-item__extra-icon"></i>${jobItem.salary}</p>
              <p class="job-item__extra"><i class="fa-solid fa-location-dot job-item__extra-icon"></i>${jobItem.location}</p>
            </div>
          </div>
          <div class="job-item__right">
               <svg style='width:15px;' xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="job-item__bookmark-icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
</svg>
            <time class="job-item__time">${jobItem.daysAgo}d</time>
          </div>
        </a>
      </li>
            `;
    jobListBookmarksEl.insertAdjacentHTML("beforeend", jobItemHtml);
  });
}

export default renderBookmarkedJobs;