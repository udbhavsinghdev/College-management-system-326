function getComplaints() {
  const data = localStorage.getItem("campusComplaints");
  if (data) {
    return JSON.parse(data);
  }
  return [];
}

const navLinks = document.querySelectorAll("nav a");
const currentPage = window.location.pathname.split("/").pop() || "index.html";

for (let i = 0; i < navLinks.length; i++) {
  if (navLinks[i].getAttribute("href") === currentPage) {
    navLinks[i].style.fontWeight = "bold";
    navLinks[i].style.textDecoration = "underline";
  }
}

const form = document.getElementById("complaintForm") || document.querySelector("form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const category = document.getElementById("category").value;
    const problem = document.getElementById("complaint").value.trim();

    if (name === "" || category === "" || problem === "") {
      alert("Please fill in all fields before submitting.");
      return;
    }

    const complaints = getComplaints();
    const ticketId = "CC-" + (1112 + complaints.length);

    const newComplaint = {
      id: ticketId,
      name: name,
      category: category,
      problem: problem,
      status: "Submitted"
    };

    complaints.push(newComplaint);
    localStorage.setItem("campusComplaints", JSON.stringify(complaints));

    alert("Complaint submitted! Your Ticket ID is " + ticketId);
    form.reset();
  });
}

const complaintsList = document.getElementById("complaintsList");
const searchInput = document.getElementById("complaintSearch");
const noResults = document.getElementById("noResults");

if (complaintsList) {
  const savedComplaints = getComplaints();

  for (let i = 0; i < savedComplaints.length; i++) {
    const item = savedComplaints[i];

    const card = document.createElement("section");
    card.className = "status";

    const title = document.createElement("h3");
    title.textContent = "Ticket: " + item.id + " (" + item.category + ")";

    const studentLine = document.createElement("p");
    studentLine.textContent = "Student: " + item.name;

    const problemLine = document.createElement("p");
    problemLine.textContent = "Problem: " + item.problem;

    const statusLine = document.createElement("p");
    statusLine.innerHTML = '<strong>Status:</strong> <span class="badge badge-pending">Submitted</span>';

    card.appendChild(title);
    card.appendChild(studentLine);
    card.appendChild(problemLine);
    card.appendChild(statusLine);

    complaintsList.appendChild(card);
  }
}

if (searchInput && complaintsList) {
  searchInput.addEventListener("input", function () {
    const keyword = searchInput.value.toLowerCase().trim();
    const cards = complaintsList.getElementsByClassName("status");
    let matchCount = 0;

    for (let i = 0; i < cards.length; i++) {
      const cardText = cards[i].textContent.toLowerCase();

      if (cardText.includes(keyword)) {
        cards[i].style.display = "block";
        matchCount++;
      } else {
        cards[i].style.display = "none";
      }
    }

    if (noResults) {
      if (matchCount === 0) {
        noResults.style.display = "block";
      } else {
        noResults.style.display = "none";
      }
    }
  });
}