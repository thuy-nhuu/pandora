// Đường dẫn tính từ file HTML gọi script (các file HTML đều nằm trong thư mục html/)
const jsonUrl = "../js/users.json";

async function loadUserData() {
  let userData = JSON.parse(localStorage.getItem("userList"));

  if (!userData) {
    try {
      const response = await fetch(jsonUrl);
      userData = await response.json();
    } catch (error) {
      console.error("Không thể đọc file users.json:", error);
      userData = [];
    }
    localStorage.setItem("userList", JSON.stringify(userData));
  }

  return userData;
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("currentUser"));
}

export { loadUserData, getCurrentUser };
