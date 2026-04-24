const form = document.getElementById("contactForm");
const contactList = document.getElementById("contactList");
const message = document.getElementById("message");
const spinner = document.getElementById("spinner");
const btnSubmit = document.getElementById("btnSubmit");

const nameInput = document.getElementById("name");
const lastnameInput = document.getElementById("lastname");
const phoneInput = document.getElementById("phone");
const cityInput = document.getElementById("city");
const addressInput = document.getElementById("address");

let contacts = JSON.parse(localStorage.getItem("contacts")) || [
  {
    id: 1,
    name: "Pepito",
    lastname: "Perez",
    phone: "123456789",
    city: "Cali",
    address: "Calle 1",
    gender: "male"
  },
  {
    id: 2,
    name: "Fabiola",
    lastname: "Perea",
    phone: "987654321",
    city: "Palmira",
    address: "Calle 2",
    gender: "female"
  }
];

let editId = null;

document.addEventListener("DOMContentLoaded", () => {
  saveContacts();
  renderContacts();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const lastname = lastnameInput.value.trim();
  const phone = phoneInput.value.trim();
  const city = cityInput.value.trim();
  const address = addressInput.value.trim();
  const genderSelected = document.querySelector("input[name='gender']:checked");

  if (!name || !lastname || !phone || !city || !address || !genderSelected) {
    showMessage("Todos los campos son obligatorios", "error");
    return;
  }

  if (!validatePhone(phone)) {
    showMessage("El teléfono solo debe contener números y mínimo 7 dígitos", "error");
    return;
  }

  showSpinner();

  setTimeout(() => {
    const contact = {
      id: editId || Date.now(),
      name,
      lastname,
      phone,
      city,
      address,
      gender: genderSelected.value
    };

    if (editId) {
      contacts = contacts.map((item) => {
        if (item.id === editId) {
          return contact;
        }

        return item;
      });

      showMessage("Contacto actualizado correctamente", "success");
      btnSubmit.textContent = "ADD";
      editId = null;
    } else {
      contacts.push(contact);
      showMessage("Contacto agregado correctamente", "success");
    }

    saveContacts();
    renderContacts();
    form.reset();
    hideSpinner();
  }, 800);
});

function renderContacts() {
  contactList.innerHTML = "";

  if (contacts.length === 0) {
    contactList.innerHTML = `
      <article class="contact-card">
        <p class="contact-info">No hay contactos registrados</p>
      </article>
    `;
    return;
  }

  contacts.forEach((contact) => {
    const icon = contact.gender === "female" ? "👩" : "👨";

    const card = document.createElement("article");
    card.classList.add("contact-card");

    card.innerHTML = `
      <p class="contact-info">
        ${icon} ${contact.name} ${contact.lastname} - ${contact.city}
      </p>

      <div class="actions">
        <button class="action-btn" onclick="editContact(${contact.id})">📝</button>
        <button class="action-btn" onclick="deleteContact(${contact.id})">🗑️</button>
      </div>
    `;

    contactList.appendChild(card);
  });
}

function editContact(id) {
  const contact = contacts.find((item) => item.id === id);

  if (!contact) {
    return;
  }

  nameInput.value = contact.name;
  lastnameInput.value = contact.lastname;
  phoneInput.value = contact.phone;
  cityInput.value = contact.city;
  addressInput.value = contact.address;

  document.querySelector(`input[name='gender'][value='${contact.gender}']`).checked = true;

  editId = id;
  btnSubmit.textContent = "UPDATE";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function deleteContact(id) {
  const confirmDelete = confirm("¿Seguro que deseas eliminar este contacto?");

  if (!confirmDelete) {
    return;
  }

  showSpinner();

  setTimeout(() => {
    contacts = contacts.filter((item) => item.id !== id);

    saveContacts();
    renderContacts();
    showMessage("Contacto eliminado correctamente", "success");
    hideSpinner();
  }, 500);
}

function saveContacts() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function validatePhone(phone) {
  const regex = /^[0-9]{7,}$/;
  return regex.test(phone);
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type}`;

  setTimeout(() => {
    message.textContent = "";
    message.className = "message";
  }, 3000);
}

function showSpinner() {
  spinner.classList.remove("hidden");
}

function hideSpinner() {
  spinner.classList.add("hidden");
}