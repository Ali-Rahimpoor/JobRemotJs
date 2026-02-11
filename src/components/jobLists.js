import { jobDetailsContentEl,jobListSearchEl,state } from "../common.js";
import renderSpinner from "./renderSpinner.js";
import renderJob from "./renderJob.js";
import { getData } from "../helpers/api.js";

const clickJob = (e)=>{
   e.preventDefault();
   const jobItemEl = e.target.closest('.job-item');

   document.querySelector('.job-item--active')?.classList.remove('job-item--active');
   jobItemEl.classList.add('job-item--active');

   jobDetailsContentEl.innerHTML='';
   renderSpinner('jobList');
   setTimeout(() => {
   const jobId = jobItemEl.children[0].getAttribute('id');
    findJob(jobId); 
    renderSpinner('jobList');
    state.activeJobId=jobId;
   }, 500);
   
}


const findJob = (id)=>{
    const data = getData();
    data.forEach(item=>{
        if(item.id == id){
            renderJob(item);
        }
    })
}




jobListSearchEl.addEventListener('click',clickJob);