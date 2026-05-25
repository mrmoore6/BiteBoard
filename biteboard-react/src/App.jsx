import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";

function App() {
  const [jobInput, setJobInput] = useState("");
  const [jobs, setJobs] = useState([]);
  const [status, setStatus] = useState("applied");
  const [deletedJobs, setDeletedJobs] = useState([]);

  function updatedJobStatus(index, newStatus) {
    const updatedJobs = jobs.map((job, i) => {
      if (i == index) {
        return { ...job, status: newStatus };
      }

      return job;
    });

    setJobs(updatedJobs);
  }
  return (
    <>
      <header className="bg-slate-900 text-white text-2xl font-bold text-center py-5 shadow">
        BiteBoard
      </header>
      <section className="max-w-4xl mx-auto mt-8 bg-white p-6 rounded-2xl shadow">
        <div className="flex gap-3">
          <input
            type="text"
            className="jobInput flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400"
            placeholder="enter job"
            value={jobInput}
            onChange={(e) => setJobInput(e.target.value)}
          />

          <button
            className="clearBtn bg-gray-200 px-5 py-2 rounded-lg hover:bg-gray-300"
            onClick={() => setJobInput("")}
          >
            Clear
          </button>

          <button
            className="addJob bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-700"
            onClick={() => {
              setJobs([
                ...jobs,
                {
                  title: jobInput,
                  status: status,
                },
              ]);
            }}
          >
            Add
          </button>

          <select
            className="actionSelect border rounded-lg px-3 py-2"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="applied">Applied</option>
            <option value="interviewed">Interviewed</option>
            <option value="rejected">Rejected</option>
            <option value="offer">Offer</option>
            <option value="followUp">Follow Up Needed</option>
          </select>
        </div>
      </section>
      <section className="w-full mx-w-4xl mx-auto mt-6 space-y-4 px-4">
        {jobs.map((job, index) => (
          <div
            key={index}
            className="flex justify-between items-center bg-white p-6 rounded-2xl shadow w-full"
          >
            <h2 className="font-bold text-lg text-slate-900">{job.title}</h2>
            <select
              value={job.status}
              onChange={(e) => updatedJobStatus(index, e.target.value)}
              className="border rounded-lg px-3 py-2"
            >
              <option value="applied">Applied</option>
              <option value="interviewed">Interviewed</option>
              <option value="rejected">Rejected</option>
              <option value="offer">Offer</option>
              <option value="followUp">Follow Up Needed</option>
            </select>
            <button
              className="deleteBtn bg-gray-200 px-5 py-2 rounded-lg hover:bg-gray-300"
              onClick={() => {
                const upadatedJobs = jobs.filter((_, i) => i != index);
                setJobs(upadatedJobs);
              }}
            >
              X
            </button>
          </div>
        ))}
      </section>
    </>
  );
}

export default App;
