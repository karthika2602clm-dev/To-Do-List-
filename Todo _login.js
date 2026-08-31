function toggleForm() { 
  const login = document.querySelector(".login-container"); 
  const register = document.querySelector(".register-container"); 
  if (login.style.display === "none") { 
    login.style.display = "block"; 
    register.style.display = "none"; 
  } else { 
    login.style.display = "none"; 
    register.style.display = "block"; 
  } 
} 
function register() { 
  const user = document.getElementById("regUser").value.trim(); 
  const pass = document.getElementById("regPass").value.trim(); 
  if (!user || !pass) { 
    alert("Please fill all fields!"); 
    return; 
  } 
  localStorage.setItem("username", user); 
  localStorage.setItem("password", pass); 
  alert("Registration successful! Please login."); 
  toggleForm(); 
} 
36 
 
 
function login() { 
  const user = document.getElementById("loginUser").value.trim(); 
  const pass = document.getElementById("loginPass").value.trim(); 
  const savedUser = localStorage.getItem("username"); 
  const savedPass = localStorage.getItem("password"); 
  if (user === savedUser && pass === savedPass) { 
    alert("Login successful!"); 
    localStorage.setItem("isLoggedIn", "true"); 
    window.location.href = "todo.html"; 
  } else { 
    alert("Invalid username or password!"); 
  } 
} 
 
