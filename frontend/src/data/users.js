const KEY = "users";

const samples = [
  { name: "Sample User", email: "sample@foodie.com", status: "approved" },
  { name: "New Member", email: "new@foodie.com", status: "pending" },
];

export function getUsers() {
  return JSON.parse(localStorage.getItem(KEY)) || samples;
}

export function saveUsers(users) {
  localStorage.setItem(KEY, JSON.stringify(users));
}

export function findUser(email) {
  return getUsers().find((u) => u.email === email.toLowerCase());
}

export function addUser(name, email) {
  if (findUser(email)) return false;
  saveUsers([...getUsers(), { name, email: email.toLowerCase(), status: "pending" }]);
  return true;
}