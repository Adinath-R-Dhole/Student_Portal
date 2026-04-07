const form = document.getElementById("studentForm");
const submitButton = document.getElementById("submitButton");
const formStatus = document.getElementById("formStatus");
const recordsState = document.getElementById("recordsState");
const studentList = document.getElementById("studentList");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatDate(value) {
  return new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function renderStudents(students) {
  if (!students.length) {
    recordsState.textContent = "No students saved yet. Your first entry will appear here.";
    studentList.innerHTML = "";
    return;
  }

  recordsState.textContent = `${students.length} student record${students.length > 1 ? "s" : ""} loaded.`;
  studentList.innerHTML = students
    .map(
      (student) => {
        const fullName = escapeHtml(student.full_name);
        const branch = escapeHtml(student.branch);
        const city = escapeHtml(student.city);
        const stateName = student.state_name ? `, ${escapeHtml(student.state_name)}` : "";
        const studentId = escapeHtml(student.student_id);
        const email = student.email ? escapeHtml(student.email) : "No email";
        const phone = student.phone ? ` • ${escapeHtml(student.phone)}` : "";
        const address = escapeHtml(student.address);
        const postalCode = student.postal_code ? ` • ${escapeHtml(student.postal_code)}` : "";

        return `
        <article class="student-card">
          <div class="student-card-top">
            <div>
              <h3>${fullName}</h3>
              <div class="student-meta">
                <strong>${branch}</strong> in ${city}${stateName}
              </div>
            </div>
            <div class="student-id-badge">${studentId}</div>
          </div>
          <p class="student-meta">
            ${email}${phone}
          </p>
          <p class="student-address">
            ${address}${postalCode}
          </p>
          <p class="student-meta">Saved ${formatDate(student.created_at)}</p>
        </article>
      `;
      }
    )
    .join("");
}

async function loadStudents() {
  try {
    const response = await fetch("/api/students");
    if (!response.ok) {
      throw new Error("Failed to fetch students.");
    }
    const students = await response.json();
    renderStudents(students);
  } catch (error) {
    recordsState.textContent = "Unable to load saved records right now.";
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.textContent = "";
  submitButton.disabled = true;
  submitButton.textContent = "Saving...";

  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  try {
    const response = await fetch("/api/students", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Save failed.");
    }

    form.reset();
    formStatus.textContent = result.message;
    await loadStudents();
  } catch (error) {
    formStatus.textContent = error.message;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Save Student";
  }
});

loadStudents();
