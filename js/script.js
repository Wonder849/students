// Table

function update() 
{
  const body = document.getElementById("tableBody");
  body.innerHTML = "";

  const start = (currentPage - 1) * pageSize;
  const end = start + pageSize;
  const pageStudents = students.slice(start, end);

  pageStudents.forEach(student => 
  {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.group}</td>
      <td>${student.first} ${student.last}</td>
      <td>${student.gender}</td>
      <td>${formatDate(student.birth)}</td>
      <td><div class="status-dot ${student.active ? 'green' : 'gray'}"></div></td>
      <td>
        <button class="editBtn" data-id="${student.id}">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button class="deleteBtn" data-id="${student.id}">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </td>
    `;

    body.appendChild(row);
  });

  updateSlider();
}

function formatDate(dateStr) 
{
  const [year, month, day] = dateStr.split("-");
  return `${day}.${month}.${year}`;
}

// Пошук студента за id
function findById(id) 
{
  return students.find(s => s.id === id);
}

// Init from html

document.addEventListener("DOMContentLoaded", () =>
{
  const rows = document.querySelectorAll("#tableBody tr");

  rows.forEach(row => 
  {
    const cells = row.querySelectorAll("td");
    const [first, last] = cells[1].innerText.split(" ");
    const [day, month, year] = cells[3].innerText.split(".");

    students.push({
      id: ++idCounter,     
      group: cells[0].innerText,
      first: first,
      last: last,
      gender: cells[2].innerText,
      birth: `${year}-${month}-${day}`,
      active: cells[4].dataset.active === "true"
    });
  });

  update();
});

// Delete

document.addEventListener("click", (e) => 
{
  const btn = e.target.closest(".deleteBtn");
  if (!btn) 
  {
    return;
  }

  askDelete(Number(btn.dataset.id));
});

function askDelete(id) 
{
  deleteIndex = id; 
  const student = findById(id);

  document.getElementById("deleteText").innerText =`Are you sure you want to delete ${student.first} ${student.last}?`;
  document.getElementById("deleteModal").style.display = "flex";
}

document.addEventListener("DOMContentLoaded", () => 
{
  document.getElementById("confirmDeleteBtn").addEventListener("click", () => 
  {
    // видаляємо за id
    students = students.filter(s => s.id !== deleteIndex);
    if (currentPage > Math.ceil(students.length / pageSize)) 
    {
      currentPage = 1;
    }

    document.getElementById("deleteModal").style.display = "none";
    update();
  });

  document.getElementById("closeDeleteBtn").addEventListener("click", () => 
  {
    document.getElementById("deleteModal").style.display = "none";
  });
});

// Add / Edit

document.addEventListener("DOMContentLoaded", () => 
{

  // Add
  document.getElementById("addBtn").addEventListener("click", () => 
  {
    openForm(null);
  });

  // Edit
  document.addEventListener("click", (e) => 
  {
    const btn = e.target.closest(".editBtn");
    if (!btn) 
    {
      return;
    }

    openForm(Number(btn.dataset.id));
  });

  // Cancel buttons (× і Cancel)
  document.getElementById("cancelFormBtn").addEventListener("click", () => 
  {
    document.getElementById("formModal").style.display = "none";
  });

  document.getElementById("cancelFormBtn2").addEventListener("click", () => 
  {
    document.getElementById("formModal").style.display = "none";
  });

  // Save / Create
  document.getElementById("saveFormBtn").addEventListener("click", () => 
  {
    saveForm();
  });

});


function openForm(id) {

  // Дефолтні значення 
  let studentId = "";  
  let first = "";
  let last = "";
  let group = "";
  let gender = "";
  let birth = "";
  let active = "";  
  let title = "Add student";
  let btnText = "Create";

  // Пошук за id
  if (id !== null && id !== undefined) 
  {
    const s = findById(id);

    studentId = String(s.id);
    first = s.first;
    last = s.last;
    group = s.group;      
    gender = s.gender;     
    birth = s.birth;
    active = String(s.active); 

    title = "Edit student";
    btnText = "Save";
  }

  // Запис в поля форми
  document.getElementById("formTitle").innerText = title;
  document.getElementById("saveFormBtn").innerText = btnText;
  document.getElementById("studentId").value = studentId;
  document.getElementById("fieldFirst").value = first;
  document.getElementById("fieldLast").value = last;
  document.getElementById("fieldGroup").value = group;
  document.getElementById("fieldGender").value = gender;
  document.getElementById("fieldBirth").value = birth;
  document.getElementById("fieldActive").value = active;

  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  document.getElementById("fieldBirth").max = yesterday.toISOString().split("T")[0];

  // Очистка помилок
  ["errFirst", "errLast", "errGroup", "errGender", "errBirth", "errActive"].forEach(errId => { document.getElementById(errId).innerText = ""; });

  document.getElementById("formModal").style.display = "flex";
}

// Перевірки
function validateForm() 
{
  let valid = true;

  const first  = document.getElementById("fieldFirst").value.trim();
  const last   = document.getElementById("fieldLast").value.trim();
  const group  = document.getElementById("fieldGroup").value;
  const gender = document.getElementById("fieldGender").value;
  const birth  = document.getElementById("fieldBirth").value;
  const active = document.getElementById("fieldActive").value;

  if (first.length === 0) 
  {
    document.getElementById("errFirst").innerText = "First name is required";
    valid = false;
  } 
  else if (first.length < 3) 
  {
    document.getElementById("errFirst").innerText = "Minimum 3 characters";
    valid = false;
  } 
  else if (first.length > 50) 
  {
    document.getElementById("errFirst").innerText = "Maximum 50 characters";
    valid = false;
  } 
  else 
  {
    document.getElementById("errFirst").innerText = "";
  }

  if (last.length === 0) 
  {
    document.getElementById("errLast").innerText = "Last name is required";
    valid = false;
  } 
  else if (last.length < 3) 
  {
    document.getElementById("errLast").innerText = "Minimum 3 characters";
    valid = false;
  } 
  else if (last.length > 50) 
  {
    document.getElementById("errLast").innerText = "Maximum 50 characters";
    valid = false;
  } 
  else 
  {
    document.getElementById("errLast").innerText = "";
  }

  if (group.length === 0) 
  {
    document.getElementById("errGroup").innerText = "Please select group";
    valid = false;
  } 
  else 
  {
    document.getElementById("errGroup").innerText = "";
  }

  if (gender.length === 0) 
  {
    document.getElementById("errGender").innerText = "Please select gender";
    valid = false;
  }
  else 
  {
    document.getElementById("errGender").innerText = "";
  }

  if (birth.length === 0) 
  {
    document.getElementById("errBirth").innerText = "Birthday is required";
    valid = false;
  } 
  else if (birth >= new Date().toISOString().split("T")[0]) 
  {
    document.getElementById("errBirth").innerText = "Birthday must be in the past";
    valid = false;
  } 
  else 
  {
    document.getElementById("errBirth").innerText = "";
  }

  if (active.length === 0) 
  {
    document.getElementById("errActive").innerText = "Please select status";
    valid = false;
  } 
  else 
  {
    document.getElementById("errActive").innerText = "";
  }

  return valid;
}

// Save

function saveForm() 
{
  if (!validateForm()) 
  {
    return;
  }

  const studentId = document.getElementById("studentId").value;
  const first = document.getElementById("fieldFirst").value.trim();
  const last = document.getElementById("fieldLast").value.trim();
  const group = document.getElementById("fieldGroup").value;
  const gender = document.getElementById("fieldGender").value;
  const birth = document.getElementById("fieldBirth").value;
  const active = document.getElementById("fieldActive").value === "true";

  // query string
  const serverString =
    `id=${encodeURIComponent(studentId)}` +
    `&first=${encodeURIComponent(first)}` +
    `&last=${encodeURIComponent(last)}` +
    `&group=${encodeURIComponent(group)}` +
    `&gender=${encodeURIComponent(gender)}` +
    `&birth=${encodeURIComponent(birth)}` +
    `&active=${encodeURIComponent(active)}`;

  console.log("Data to server:", serverString);

  if (studentId === "") 
  {
    // Add
    students.push({ id: ++idCounter, first, last, group, gender, birth, active });
    currentPage = Math.ceil(students.length / pageSize);
  } 
  else 
  {
    // Edit
    const s = findById(Number(studentId));
    s.first = first;
    s.last = last;
    s.group = group;
    s.gender = gender;
    s.birth = birth;
    s.active = active;
  }

  document.getElementById("formModal").style.display = "none";
  update();
}

// Slider

function updateSlider() 
{
  const pages = Math.ceil(students.length / pageSize);
  const box = document.getElementById("slider");
  box.innerHTML = "";

  // Кнопка <
  const prev = document.createElement("button");
  prev.innerText = "‹";
  prev.disabled = currentPage === 1;
  prev.onclick = () => { currentPage--; update(); };
  box.appendChild(prev);

  // Номери сторінок
  for (let i = 1; i <= pages; i++) 
  {
    const btn = document.createElement("button");
    btn.innerText = i;
    if (i === currentPage) 
    {
      btn.classList.add("active");
    }

    btn.onclick = () => { currentPage = i; update(); };
    box.appendChild(btn);
  }

  // Кнопка >
  const next = document.createElement("button");
  next.innerText = "›";
  next.disabled = currentPage === pages;
  next.onclick = () => { currentPage++; update(); };
  box.appendChild(next);
}

// Sidebar

document.querySelectorAll(".sidebar a").forEach(link => 
{
  link.onclick = function () 
  {
    document.querySelectorAll(".sidebar a").forEach(a => a.classList.remove("active"));
    this.classList.add("active");
  };
});

document.addEventListener("DOMContentLoaded", () => 
{
  const burger = document.getElementById("burgerBtn");
  const sidebar = document.querySelector(".sidebar");
  const overlay = document.getElementById("sidebarOverlay");

  function openSidebar() 
  { 
    sidebar.classList.add("open");    
    overlay.classList.add("open"); 
  }

  function closeSidebar() 
  { 
    sidebar.classList.remove("open"); 
    overlay.classList.remove("open"); 
  }

  burger.onclick  = openSidebar;
  overlay.onclick = closeSidebar;

  document.querySelectorAll(".sidebar a").forEach(link => 
  {
    link.addEventListener("click", closeSidebar);
  });
});