const API_URL = "http://localhost:3000/api/users";

const userList = document.getElementById("user-list");
const postResult = document.getElementById("post-result");
const form = document.getElementById("user-form");

// Получение списка пользователей
async function fetchUsers() {
  try {
    const res = await fetch(API_URL);
    const users = await res.json();

    userList.innerHTML = "";
    users.forEach(user => {
      const div = document.createElement("div");
      div.className = "user";
      div.textContent = `ID: ${user.id}, Name: ${user.name}, Job: ${user.job}`;
      userList.appendChild(div);
    });
  } catch (err) {
    userList.textContent = "Ошибка при загрузке пользователей";
  }
}

// Создание нового пользователя
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const job = document.getElementById("job").value;

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, job })
    });

    const data = await res.json();
    postResult.textContent = JSON.stringify(data, null, 2);

    // Очистка формы
    form.reset();
  } catch (err) {
    postResult.textContent = "Ошибка при создании пользователя";
  }
});

// Загружаем пользователей при старте
fetchUsers();
