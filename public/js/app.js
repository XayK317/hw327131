const STORAGE_KEY = "hw327131.students";

const studentForm = document.querySelector("#student-form");
const studentList = document.querySelector("#student-list");
const studentCount = document.querySelector("#student-count");
const feedback = document.querySelector("#feedback");

function showFeedback(message, type = "success") {
  feedback.textContent = message;
  feedback.className = `feedback feedback--${type}`;
  feedback.hidden = false;
}

function readStudents() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === null) return [];

  const students = JSON.parse(stored);
  if (!Array.isArray(students) || !students.every(isStudentRecord)) {
    throw new Error("Saved student data has an unexpected format.");
  }
  return students;
}

function isStudentRecord(value) {
  return value !== null
    && typeof value === "object"
    && typeof value.name === "string"
    && typeof value.age === "number"
    && typeof value.phone === "string"
    && typeof value.email === "string"
    && Array.isArray(value.classes)
    && value.classes.every((className) => typeof className === "string");
}

function createDetail(label, value) {
  const detail = document.createElement("div");
  detail.className = "student-card__detail";
  const name = document.createElement("span");
  name.className = "student-card__label";
  name.textContent = label;
  const content = document.createElement("span");
  content.className = "student-card__value";
  content.textContent = value;
  detail.append(name, content);
  return detail;
}

function createStudentCard(student, index) {
  const card = document.createElement("article");
  card.className = "student-card";

  const header = document.createElement("div");
  header.className = "student-card__header";
  const initials = document.createElement("span");
  initials.className = "student-card__avatar";
  initials.setAttribute("aria-hidden", "true");
  initials.textContent = student.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const nameGroup = document.createElement("div");
  const name = document.createElement("h3");
  name.className = "student-card__name";
  name.textContent = student.name;
  const identifier = document.createElement("span");
  identifier.className = "student-card__id";
  identifier.textContent = `STUDENT ${String(index + 1).padStart(2, "0")}`;
  nameGroup.append(name, identifier);
  header.append(initials, nameGroup);

  const details = document.createElement("div");
  details.className = "student-card__details";
  details.append(
    createDetail("Age", `${student.age} years`),
    createDetail("Phone", student.phone),
    createDetail("Email", student.email)
  );

  const classes = document.createElement("div");
  classes.className = "student-card__classes";
  const classesLabel = document.createElement("span");
  classesLabel.className = "student-card__label";
  classesLabel.textContent = "Classes";
  const tags = document.createElement("div");
  tags.className = "class-tags";
  for (const className of student.classes) {
    const tag = document.createElement("span");
    tag.className = "class-tag";
    tag.textContent = className;
    tags.append(tag);
  }
  classes.append(classesLabel, tags);
  card.append(header, details, classes);
  return card;
}

function renderStudents() {
  try {
    const students = readStudents();
    studentCount.textContent = String(students.length);
    if (students.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      const icon = document.createElement("span");
      icon.className = "empty-state__icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "✳";
      const title = document.createElement("h3");
      title.textContent = "Your class list starts here";
      const message = document.createElement("p");
      message.textContent = "Add a student using the form, then come back to this panel to see their details.";
      empty.append(icon, title, message);
      studentList.replaceChildren(empty);
      return;
    }

    const cards = students.map(createStudentCard);
    studentList.replaceChildren(...cards);
    feedback.hidden = true;
  } catch (error) {
    studentCount.textContent = "—";
    showFeedback(
      error instanceof SyntaxError
        ? "Saved student data could not be read. It may be damaged; your data has not been overwritten."
        : "Could not read student data from this browser. Check that local storage is available.",
      "error"
    );
    console.error("Unable to read student records:", error);
  }
}

studentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!studentForm.reportValidity()) return;

  const formData = new FormData(studentForm);
  const classes = String(formData.get("classes"))
    .split(",")
    .map((className) => className.trim())
    .filter(Boolean);

  if (classes.length === 0) {
    showFeedback("Enter at least one class code, separated by commas.", "error");
    document.querySelector("#student-classes").focus();
    return;
  }

  const student = {
    name: String(formData.get("name")).trim(),
    age: Number(formData.get("age")),
    phone: String(formData.get("phone")).trim(),
    email: String(formData.get("email")).trim(),
    classes: [...new Set(classes)]
  };

  if (!Number.isInteger(student.age) || student.age < 1 || student.age > 120) {
    showFeedback("Enter a whole-number age between 1 and 120.", "error");
    document.querySelector("#student-age").focus();
    return;
  }

  try {
    const students = readStudents();
    students.push(student);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    studentForm.reset();
    renderStudents();
    showFeedback(`${student.name} was saved. Your directory is up to date.`);
  } catch (error) {
    showFeedback(
      error instanceof SyntaxError
        ? "Saved student data could not be read, so this record was not added. Your data has not been overwritten."
        : "Could not save this student. Check that browser storage is available and has space.",
      "error"
    );
    console.error("Unable to save student record:", error);
  }
});

document.querySelector("#show-students").addEventListener("click", () => {
  renderStudents();
  studentList.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY || event.key === null) renderStudents();
});

renderStudents();
