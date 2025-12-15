// Dữ liệu mẫu nhân viên
const defaultEmployees = [
    { id: "NV001", name: "Đào Hậu Phương", role: "Quản lý (Admin)", email: "phuong@cachep.com", phone: "0912345678", date: "2023-01-01" },
    { id: "NV002", name: "Lê Thị Thu", role: "Bán hàng", email: "thu@cachep.com", phone: "0987654321", date: "2024-06-15" },
    { id: "NV003", name: "Trần Văn Ánh", role: "Thủ kho", email: "kho@cachep.com", phone: "0911223344", date: "2024-08-20" }
];

// Khởi tạo
let employees = JSON.parse(localStorage.getItem('adminEmployees')) || defaultEmployees;
let modalInstance = null;

document.addEventListener('DOMContentLoaded', function() {
    modalInstance = new bootstrap.Modal(document.getElementById('empModal'));
    renderTable();
});

// Hàm hiển thị bảng
function renderTable() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = ''; 

    employees.forEach((emp, index) => {
        // Màu sắc badge chức vụ
        let badgeClass = 'bg-secondary';
        if(emp.role.includes('Admin')) badgeClass = 'bg-primary';
        else if(emp.role.includes('Bán hàng')) badgeClass = 'bg-info text-dark';
        else if(emp.role.includes('Thủ kho')) badgeClass = 'bg-warning text-dark';

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${emp.id}</td>
            <td class="fw-bold">${emp.name}</td>
            <td><span class="badge ${badgeClass}">${emp.role}</span></td>
            <td>${emp.email}</td>
            <td>${emp.phone}</td>
            <td>${emp.date}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editEmp(${index})"><i class="bi bi-pencil"></i></button>
                <button class="btn btn-sm btn-danger" onclick="deleteEmp(${index})"><i class="bi bi-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    localStorage.setItem('adminEmployees', JSON.stringify(employees));
}

// Mở Modal Thêm mới
function openModal() {
    document.getElementById('modalTitle').innerText = "Thêm Nhân Viên Mới";
    document.getElementById('empIndex').value = ""; // Xóa index ẩn
    document.getElementById('empName').value = "";
    document.getElementById('empRole').value = "Bán hàng";
    document.getElementById('empEmail').value = "";
    document.getElementById('empPhone').value = "";
    document.getElementById('empDate').value = new Date().toISOString().split('T')[0]; // Ngày hôm nay
    modalInstance.show();
}

// Lưu (Thêm hoặc Sửa)
function saveEmp() {
    const index = document.getElementById('empIndex').value;
    const name = document.getElementById('empName').value;
    const role = document.getElementById('empRole').value;
    const email = document.getElementById('empEmail').value;
    const phone = document.getElementById('empPhone').value;
    const date = document.getElementById('empDate').value;

    if (name === "" || email === "") {
        alert("Vui lòng nhập tên và email!");
        return;
    }

    if (index === "") {
        // Thêm mới (Tự sinh ID kiểu NVxxx)
        const newId = "NV" + String(employees.length + 1).padStart(3, '0');
        employees.push({ id: newId, name, role, email, phone, date });
    } else {
        // Sửa
        const i = parseInt(index);
        employees[i].name = name;
        employees[i].role = role;
        employees[i].email = email;
        employees[i].phone = phone;
        employees[i].date = date;
    }

    renderTable();
    modalInstance.hide();
}

// Sửa
function editEmp(index) {
    const emp = employees[index];
    document.getElementById('modalTitle').innerText = "Cập Nhật Nhân Viên";
    document.getElementById('empIndex').value = index;
    document.getElementById('empName').value = emp.name;
    document.getElementById('empRole').value = emp.role;
    document.getElementById('empEmail').value = emp.email;
    document.getElementById('empPhone').value = emp.phone;
    document.getElementById('empDate').value = emp.date;
    modalInstance.show();
}

// Xóa
function deleteEmp(index) {
    if (confirm("Bạn có chắc muốn xóa nhân viên này không?")) {
        employees.splice(index, 1);
        renderTable();
    }
}