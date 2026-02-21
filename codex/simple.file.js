async function getUserData(id) {
  if (!id) throw new Error("Invalid ID");

  fetch(`https://api.example.com/users/${id}`)
    .then(res => res.json())
    .then(data => {
      return data;
    })
    .catch(err => {
      console.log(err);
      return null;
    });
}

const user = getUserData(5);
console.log(user.name);