let students = [];
let selectedIndex = -1;
const list = document.getElementById("studentList");
function renderList() {
    list.innerHTML = "";
    students.forEach((s, index) => {
        let li = document.createElement("li");
        li.textContent = `${s.name} - ${s.batch}`;

        li.onclick = () => {
            selectedIndex = index;
        };
        list.appendChild(li);
    });
    updateCounts();
}
function addStudent() {
    let name = document.getElementById("name").value;
    let address = document.getElementById("address").value;
    let batch = document.getElementById("batch").value;
    if (name === "" || address === "" || batch === "") {
        alert("Please fill all fields");
        return;
    }
    students.push({ name, address, batch });
    clearFields();
    renderList();
}
function deleteStudent() {
    if (selectedIndex === -1) {
        alert("Select a student to delete");
        return;
    }
    let confirmDelete = confirm("Are you sure?");
    if (confirmDelete) {
        students.splice(selectedIndex, 1);
        selectedIndex = -1;
        renderList();
    }
}
function updateCounts() {
    document.getElementById("totalCount").textContent = students.length;

    let countB002 = students.filter(s => s.batch === "B002").length;
    document.getElementById("b002Count").textContent = countB002;
}
function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("address").value = "";
    document.getElementById("batch").value = "";
}
document.getElementById("batch").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addStudent();
    }
});
