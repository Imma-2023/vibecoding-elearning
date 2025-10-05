// Redirect to login if not logged in
if (!localStorage.getItem('loggedInUser')) {
  window.location.href = 'login.html';
}

const courses = [
  { id: 1, title: "Intro to HTML", description: "Learn the basics of web structure." },
  { id: 2, title: "CSS for Beginners", description: "Make your websites look amazing." },
  { id: 3, title: "JavaScript Essentials", description: "Add life and logic to your sites." }
];

const courseContainer = document.getElementById('courses');

// Load completed courses from localStorage
let completedCourses = JSON.parse(localStorage.getItem('completedCourses')) || [];

// Display courses
courses.forEach(course => {
  const card = document.createElement('div');
  card.classList.add('course-card');

  const isCompleted = completedCourses.includes(course.id);

  card.innerHTML = `
    <h3>${course.title}</h3>
    <p>${course.description}</p>
    <button ${isCompleted ? 'disabled' : ''} onclick="markCompleted(${course.id})">
      ${isCompleted ? '✅ Completed' : 'Mark as Completed'}
    </button>
  `;

  courseContainer.appendChild(card);
});

// Function to mark course as completed
function markCompleted(id) {
  if (!completedCourses.includes(id)) {
    completedCourses.push(id);
    localStorage.setItem('completedCourses', JSON.stringify(completedCourses));
    alert(`You completed: ${courses.find(c => c.id === id).title}! 🎉`);
    location.reload(); // refresh the page to update the UI
  }
}
