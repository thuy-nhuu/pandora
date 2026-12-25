import { loadUserData, saveToUsersJson } from "./user.js";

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
    let jsonUserData = await loadUserData();

    for (let i = 0; i < jsonUserData.length; i++) {
      if (email === jsonUserData[i].email) {
        emailError.textContent = "Email này đã được sử dụng.";
        return;
      }
      if (name === jsonUserData[i].fullName) {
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

    const isSaved = await saveToUsersJson(newUser);
    if (isSaved) {
      alert("Đăng kí thành công và đã lưu vào users.json!");
      window.location.href = "./signin.html";
    } else {
      alert("Lỗi: Không thể ghi vào file users.json!");
    }
  }
}

registerForm.addEventListener("submit", handleRegister);
