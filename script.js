const subjects = ["Science", "Mathematics", "Technology", "Engineering"];

const subjectList = document.getElementById("subject-list");
subjects.forEach(subject => {
  const li = document.createElement("li");
  li.textContent = subject;
  li.style.cursor = "pointer";
  li.addEventListener("mouseenter", () => li.style.color = "#facc15");
  li.addEventListener("mouseleave", () => li.style.color = "white");
  li.addEventListener("click", () => alert(`Exploring ${subject} lessons...`));
  subjectList.appendChild(li);
});

// Add button event listeners for demo alerts
document.getElementById("btn-lessons").addEventListener("click", () => {
  alert("Navigating to Subjects Lessons...");
});

document.getElementById("btn-play").addEventListener("click", () => {
  alert("Starting learning games...");
});

document.getElementById("btn-progress").addEventListener("click", () => {
  alert("Opening progress dashboard...");
});

document.getElementById("btn-resources").addEventListener("click", () => {
  alert("Exploring offline resources...");
});
