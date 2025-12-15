// Dữ liệu mẫu khách hàng
const defaultCustomers = [
    { id: "KH001", name: "Nguyễn Văn An", email: "nguyenvana@gmail.com", phone: "0909123456", date: "2024-01-10", points: 150, status: "Hoạt động" },
    { id: "KH002", name: "Trần Thị Bích", email: "tranthib@gmail.com", phone: "0988776655", date: "2024-03-15", points: 50, status: "Hoạt động" },
    { id: "KH003", name: "Phạm Văn Cao", email: "spam@gmail.com", phone: "0123456789", date: "2025-11-22", points: 0, status: "Khóa" }
];

// Khởi tạo
let customers = JSON.parse(localStorage.getItem('adminCustomers')) || defaultCustomers;
let modalInstance = null;

document.addEventListener('DOMContentLoaded', function() {
    modalInstance = new bootstrap.Modal(document.getElementById('custModal'));
    renderTable();
});

// Hàm hiển thị bảng
function renderTable() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = ''; 

    customers.forEach((cust, index) => {
        let badgeClass = cust.status === "Hoạt động" ? "bg-success" : "bg-danger";
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${cust.id}</td>
            <td class="fw-bold">${cust.name}</td>
            <td>${cust.email}</td>
            <td>${cust.phone}</td>
            <td>${cust.date}</td>
            <td>${cust.points}</td>
            <td><span class="badge ${badgeClass}">${cust.status}</span></td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editCust(${index})"><i class="bi bi-pencil"></i></button>
                <button class="btn btn-sm btn-danger" onclick="deleteCust(${index})"><i class="bi bi-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    localStorage.setItem('adminCustomers', JSON.stringify(customers));
}

// Mở Modal
function openModal() {
    document.getElementById('modalTitle').innerText = "Thêm Khách Hàng";
    document.getElementById('custIndex').value = "";
    document.getElementById('custName').value = "";
    document.getElementById('custEmail').value = "";
    document.getElementById('custPhone').value = "";
    document.getElementById('custPoints').value = "0";
    document.getElementById('custStatus').value = "Hoạt động";
    document.getElementById('custDate').value = new Date().toISOString().split('T')[0];
    modalInstance.show();
}

// Lưu
function saveCust() {
    const index = document.getElementById('custIndex').value;
    const name = document.getElementById('custName').value;
    const email = document.getElementById('custEmail').value;
    const phone = document.getElementById('custPhone').value;
    const points = document.getElementById('custPoints').value;
    const status = document.getElementById('custStatus').value;
    const date = document.getElementById('custDate').value;

    if (name === "" || phone === "") {
        alert("Vui lòng nhập tên và số điện thoại!");
        return;
    }

    if (index === "") {
        // Thêm mới
        const newId = "KH" + String(customers.length + 1).padStart(3, '0');
        customers.push({ id: newId, name, email, phone, date, points, status });
    } else {
        // Sửa
        const i = parseInt(index);
        customers[i].name = name;
        customers[i].email = email;
        customers[i].phone = phone;
        customers[i].points = points;
        customers[i].status = status;
        customers[i].date = date;
    }

    renderTable();
    modalInstance.hide();
}

// Sửa
function editCust(index) {
    const cust = customers[index];
    document.getElementById('modalTitle').innerText = "Cập Nhật Khách Hàng";
    document.getElementById('custIndex').value = index;
    document.getElementById('custName').value = cust.name;
    document.getElementById('custEmail').value = cust.email;
    document.getElementById('custPhone').value = cust.phone;
    document.getElementById('custPoints').value = cust.points;
    document.getElementById('custStatus').value = cust.status;
    document.getElementById('custDate').value = cust.date;
    modalInstance.show();
}

// Xóa
function deleteCust(index) {
    if (confirm("Bạn có chắc muốn xóa khách hàng này không?")) {
        customers.splice(index, 1);
        renderTable();
    }
}