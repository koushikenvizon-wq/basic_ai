function validateForm() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const errorDiv = document.getElementById('error');

  if (!username || !password) {
    errorDiv.style.display = 'block';
    return false; // Prevent form submission
  }
  errorDiv.style.display = 'none';
  alert('Login successful!'); // Placeholder for actual login action
  return false; // Prevent actual submission for this demo
}
