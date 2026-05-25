const jobInput = document.querySelector(".jobInput");
const addJob = document.querySelector(".addJob");
const clearBtn = document.querySelector(".clearBtn");
const actionSelect = document.querySelector(".actionSelect");
const jobList = document.querySelector(".jobList");

addJob.addEventListener("click", () => {
  let job_input = jobInput.value;
  let action = actionSelect.value;
  let xBtn = "X";
  let job = document.createElement("div");

  job.className =
    "jobItem max-w-4xl mx-auto mt-8 bg-white p-6 rounded-2xl shadow";

  job.innerHTML = `<div class= "flex justify-between items-center">
  <h2 class="bg-slate-500 text-white px-4 py-2 rounded-lg">
  ${job_input}
  </h2> 
        <span class= "bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm">
        ${action}
        </span>
        <button class="deleteBtn bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300">
        X
        </button>
  </div>`;
  jobList.append(job);

  let deleteBtn = job.querySelector(".deleteBtn");

  deleteBtn.addEventListener("click", () => {
    job.remove();
  });

  jobList.append(job);
});

clearBtn.addEventListener("click", () => {
  jobInput.value = "";
});
