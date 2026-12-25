let mockUserData = [
  {
    fullName: "admin",
    email: "admin@gmail.com",
    password: "adm123",
    dob: "2000-01-01",
  },
];

function loadUserData() {
  let userData = JSON.parse(localStorage.getItem("userList"));

  if (!userData) {
    userData = mockUserData;
    localStorage.setItem("userList", JSON.stringify(mockUserData));
  }

  console.log(userData);
  return userData;
}

function getCurrentUser() {
  let currentUser = JSON.parse(localStorage.getItem("currentUser"))
  return currentUser
}
export { loadUserData };
export { getCurrentUser };
