const personalInfo = {
  id: 0,
  firstName: "Nathaniel",
  lastName: "Sisican",
  username: "natnat690",
  email: "sisicango@gmail.com",
  zipcode: "7023"
};

const tableBody = document.getElementById("userTableBody");
const statusBadge = document.getElementById("status");

function splitName(name) {
  const parts = name.trim().split(/\s+/);
  return {
    firstName: parts[0] || "",
    lastName: parts.slice(1).join(" ") || "-"
  };
}

function createRow(user, isPersonal = false) {
  const row = document.createElement("tr");

  if (isPersonal) {
    row.classList.add("personal-row");
  }

  row.innerHTML = `
    <td>${user.id}</td>
    <td>${user.firstName}</td>
    <td>${user.lastName}</td>
    <td>${user.username}</td>
    <td>${user.email}</td>
    <td>${user.zipcode}</td>
  `;

  return row;
}

async function loadUsers() {
  tableBody.innerHTML = "";
  tableBody.appendChild(createRow(personalInfo, true));

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Unable to fetch API data.");
    }

    const apiUsers = await response.json();
    const formattedUsers = apiUsers.map((user) => {
      const { firstName, lastName } = splitName(user.name);

      return {
        id: user.id,
        firstName,
        lastName,
        username: user.username,
        email: user.email,
        zipcode: user.address.zipcode
      };
    });

    formattedUsers.forEach((user) => {
      tableBody.appendChild(createRow(user));
    });

    statusBadge.textContent = `Loaded ${formattedUsers.length + 1} users`;
  } catch (error) {
    const errorRow = document.createElement("tr");
    errorRow.innerHTML = `<td colspan="6" class="error-cell">${error.message}</td>`;
    tableBody.appendChild(errorRow);
    statusBadge.textContent = "Fetch failed";
  }
}

loadUsers();
