import { loadUserData } from "./user.js";

let fullNameError = document.getElementById("name-error");
let emailError = document.getElementById("email-error");
let passwordError = document.getElementById("password-error");
let confirmError = document.getElementById("confirm-error");
let dobError = document.getElementById("dob-error");
const registerForm = document.getElementById("registerForm");

function validateRegister(name, email, password, confirm, dob) {
  let valid = true;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  fullNameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  confirmError.textContent = "";
  dobError.textContent = "";

  if (!name) {
    fullNameError.textContent = "Vui lòng nhập tên người dùng.";
    valid = false;
  }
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
  if (!confirm) {
    confirmError.textContent = "Vui lòng xác nhận mật khẩu.";
    valid = false;
  } else if (confirm !== password) {
    confirmError.textContent = "Xác nhận mật khẩu không trùng khớp.";
    valid = false;
  }
  if (!dob) {
    dobError.textContent = "Vui lòng nhập ngày sinh.";
    valid = false;
  }

  return valid;
}

async function handleRegister(event) {
  event.preventDefault();

  let name = registerForm.fullName.value.trim();
  let email = registerForm.email.value.trim();
  let password = registerForm.password.value;
  let confirm = registerForm.confirmPassword.value;
  let dob = registerForm.dob.value;

  if (validateRegister(name, email, password, confirm, dob)) {
    let localUserData = await loadUserData();

    for (let i = 0; i < localUserData.length; i++) {
      if (email === localUserData[i].email) {
        emailError.textContent = "Email này đã được sử dụng.";
        return;
      }
      if (name === localUserData[i].fullName) {
        fullNameError.textContent = "Tên người dùng đã tồn tại.";
        return;
      }
    }

    let newUser = {
      fullName: name,
      email: email,
      password: password,
      dob: dob,
    };

    localUserData.push(newUser);
    localStorage.setItem("userList", JSON.stringify(localUserData));
    alert("Đăng kí thành công!");
    window.location.href = "./signin.html";
  } else {
    console.log("Đăng kí không thành công! Vui lòng kiểm tra lại thông tin.");
  }
}

registerForm.addEventListener("submit", handleRegister);
