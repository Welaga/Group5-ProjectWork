// Get form and media elements
const form = document.getElementById('studentForm');
const infoBox = document.getElementById('infoBox');
const audioPlayer = document.getElementById('audioPlayer');
const videoPlayer = document.getElementById('videoPlayer');
const playAudioBtn = document.getElementById('playAudioBtn');
const playVideoBtn = document.getElementById('playVideoBtn');
const changeBgBtn = document.getElementById('changeBgBtn');

// Handle form submission
form.addEventListener('submit', function (e) {
  e.preventDefault(); // Prevent form from refreshing the page

  // Collect input values
  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;
  const course = document.getElementById('course').value;
  const level = document.getElementById('level').value;

  // Hide form
  form.style.display = 'none';

  // Show student info
  infoBox.innerHTML = `
    <h3>✅ Student Submitted</h3>
    <p><strong>Name:</strong> ${username}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Course:</strong> ${course}</p>
    <p><strong>Level:</strong> ${level}</p>
  `;
  infoBox.style.display = 'block';
});

// Handle Play Audio
playAudioBtn.addEventListener('click', function () {
  audioPlayer.style.display = 'block';
  audioPlayer.play();
});

// Handle Play Video
playVideoBtn.addEventListener('click', function () {
  videoPlayer.style.display = 'block';
  videoPlayer.play();
});

// Handle Background Change
changeBgBtn.addEventListener('click', function () {
  document.body.style.backgroundColor =
    document.body.style.backgroundColor === 'lightblue'
      ? '#f9f9f9'
      : 'lightblue';
});
