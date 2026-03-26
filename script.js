let employees = [];


// LOAD DATA
fetch("data.json")
  .then(res => res.json())
  .then(data => {
    employees = data;
    renderEmployees();
  });

// DISPLAY EMPLOYEES
function renderEmployees() {
  let list = document.getElementById("employeeList");
  list.innerHTML = "";

  employees.forEach(emp => {
    let div = document.createElement("div");
    div.className = "employee";

    div.innerHTML = `
      <strong>${emp.firstName} ${emp.lastName}</strong>
      <br>
      <button onclick="deleteEmployee(${emp.id})">Delete</button>
    `;

    div.onclick =  () => renderSingleEmployee(emp.id);

    list.appendChild(div);
  });
}

// SHOW DETAILS
function renderSingleEmployee(id) {
  let details = document.getElementById("detailsContent");

  let emp = employees.find(e => e.id === id);

  details.innerHTML = `
    <p>Name: ${emp.firstName} ${emp.lastName}</p>
    <p>Email: ${emp.email}</p>
    <p>Phone: ${emp.phone}</p>
    <p>Salary: ${emp.salary}</p>
    <p>DOB: ${emp.dob}</p>
  `;

 
  details.classList.add("pointer");

  
}
document.getElementById("detailsContent").onclick = () => {
  let details = document.getElementById("detailsContent");

  details.innerHTML = "Click an employee";
  details.classList.remove("pointer"); 
           
};
// DELETE
function deleteEmployee(id) {
  employees = employees.filter(emp => emp.id !== id);
  renderEmployees();
}

// OPEN FORM
document.getElementById("addBtn").onclick = () => {
  document.getElementById("formPopup").classList.remove("hidden");
};

// CLOSE FORM
document.getElementById("closeBtn").onclick = () => {
  document.getElementById("formPopup").classList.add("hidden");
};

// ADD EMPLOYEE
document.getElementById("saveBtn").onclick = () => {
  let newEmp = {
    id: Date.now(),
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    salary: document.getElementById("salary").value,
    dob: document.getElementById("dob").value
  };

  employees.push(newEmp);

  renderEmployees();

  document.getElementById("formPopup").classList.add("hidden");
};
