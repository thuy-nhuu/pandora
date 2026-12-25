import { loadUserData, getCurrentUser } from "./user.js";

if (getCurrentUser()) {
  window.location.href = "./homepage.html";
}

let emailError = document.getElementById("email-error");
let passwordError = document.getElementById("password-error");
const loginForm = document.getElementById("loginForm");

function validateLogin(email, password) {
  let valid = true;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  emailError.textContent = "";
  passwordError.textContent = "";

  if (!email) {
    emailError.textContent = "Vui lòng nhập email.";
    valid = false;
  } else if (!emailRegex.test(email)) {
    emailError.textContent =
      "Email không đúng định dạng (ví dụ: ten@gmail.com).";
    valid = false;
  }
  if (!password) {
    passwordError.textContent = "Vui lòng nhập mật khẩu.";
    valid = false;
  } else if (password.length < 6 || password.length > 18) {
    passwordError.textContent = "Mật khẩu gồm 6 đến 18 ký tự.";
    valid = false;
  }

  return valid;
}

async function handleLogin(event) {
  event.preventDefault();

  let email = loginForm.email.value.trim();
  let password = loginForm.password.value;

  if (validateLogin(email, password)) {
    let localUserData = await loadUserData();
    let foundUser = localUserData.find((user) => user.email === email);

    if (!foundUser) {
      emailError.textContent = "Tài khoản chưa được đăng ký!";
      return;
    }

    if (password === foundUser.password) {
      alert("Đăng nhập thành công!");
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      window.location.href = "./homepage.html";
    } else {
      passwordError.textContent = "Mật khẩu không chính xác.";
    }
  } else {
    console.log("Đăng nhập không thành công! Vui lòng kiểm tra lại thông tin.");
  }
}

loginForm.loginBtn.addEventListener("click", handleLogin);
