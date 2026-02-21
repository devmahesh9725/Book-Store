function updateUser(user) {
  user.name = user.name.trim();
  return user;
}

const original = { name: " Mahesh " };
const updated = updateUser(original);
updated.name = "Changed";

console.log(original.name);