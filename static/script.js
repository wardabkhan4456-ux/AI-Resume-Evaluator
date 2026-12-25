const drop = document.getElementById("drop");
if (drop) {
  const input = document.getElementById("file"), name = document.getElementById("fname"),
    form = document.getElementById("form"), go = document.getElementById("go");
  const show = () => { if (input.files.length) name.textContent = input.files[0].name; };
  input.addEventListener("change", show);
  ["dragenter", "dragover"].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave", "drop"].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.remove("over"); }));
  drop.addEventListener("drop", e => { if (e.dataTransfer.files.length) { input.files = e.dataTransfer.files; show(); } });
  form.addEventListener("submit", () => { go.disabled = true; go.textContent = "Analyzing, please wait..."; });
  window.addEventListener("pageshow", () => { go.disabled = false; go.textContent = "Analyze resume"; });
}
const r = window.REPORT;
if (r && window.Chart) {
  Chart.defaults.color = "#99b5a8";
  const make = (id, type, labels, data, extra = {}) => new Chart(document.getElementById(id), {
    type, data: { labels, datasets: [{ data, backgroundColor: type === "doughnut" ? ["#45d483", "#ff8f7a"] : "#45d483", borderWidth: 0 }] },
    options: { maintainAspectRatio: false, plugins: { legend: { display: type === "doughnut" } }, ...extra }
  });
  make("scoreChart", "bar", ["Overall", "ATS"], [r.overall_score, r.ats_score], { scales: { y: { min: 0, max: 100 } } });
  make("atsChart", "doughnut", ["Score", "Gap"], [r.ats_score, 100 - r.ats_score]);
  make("skillChart", "doughnut", ["Found", "Missing"], [r.found_skills.length, r.missing_skills.length]);
  make("keyChart", "bar", r.keywords.map(k => k.word), r.keywords.map(k => k.count), { indexAxis: "y" });
}
