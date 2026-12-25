import { loadUserData } from "./user.js";
import { getCurrentUser } from "./user.js";

if (getCurrentUser()) {
  window.location.href = "/html code/homepage.html";
}
let localUserData = loadUserData();

let emailError = document.getElementById("email-error");
let passwordError = document.getElementById("password-error");
const loginForm = document.getElementById("loginForm");

function validateLogin(email, password) {
  let valid = true;

  emailError.textContent = "";
  passwordError.textContent = "";

  if (!email) {
    emailError.textContent = "Vui lòng nhập email.";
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

function handleLogin(event) {
  event.preventDefault(); // chặn tải lại trang

  let email = loginForm.email.value;
  let password = loginForm.password.value;

  if (validateLogin(email, password) == true) {
    for (let i = 0; i < localUserData.length; i++) {
      if (email === localUserData[i].email) {
        if (password == localUserData[i].password) {
          alert("Đăng nhập thành công!");
          localStorage.setItem("currentUser", JSON.stringify(localUserData[i]));
          window.location.href = "/html code/homepage.html";
          return;
        } else {
          passwordError.textContent = "Mật khẩu không chính xác.";
          return;
        }
      } else {
        emailError.textContent = "Tài khoản chưa được đăng ký!";
      }
    }
  } else {
    console.log("Đăng nhập không thành công! Vui lòng kiểm tra lại thông tin.");
  }
}

loginForm.loginBtn.addEventListener("click", handleLogin);
