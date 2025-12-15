// Dữ liệu mẫu tài khoản
const defaultAccounts = [
    { username: "admin_phuong", fullname: "Đào Hậu Phương", role: "Quản trị viên (Admin)", status: "Hoạt động", date: "2023-01-01" },
    { username: "staff_thu", fullname: "Lê Thị Thu", role: "Nhân viên Bán hàng", status: "Hoạt động", date: "2024-06-15" },
    { username: "kho_anh", fullname: "Trần Văn Ánh", role: "Thủ kho", status: "Tạm khóa", date: "2024-08-20" }
];

// Khởi tạo
let accounts = JSON.parse(localStorage.getItem('adminAccounts')) || defaultAccounts;
let modalInstance = null;

document.addEventListener('DOMContentLoaded', function() {
    modalInstance = new bootstrap.Modal(document.getElementById('accModal'));
    renderTable();
});

// Hàm hiển thị bảng
function renderTable() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = ''; 

    accounts.forEach((acc, index) => {
        // Xử lý màu sắc Badge
        let roleBadge = 'bg-secondary';
        if (acc.role.includes('Admin')) roleBadge = 'bg-danger';
        else if (acc.role.includes('Bán hàng')) roleBadge = 'bg-info text-dark';
        else if (acc.role.includes('Thủ kho')) roleBadge = 'bg-warning text-dark';

        let statusBadge = acc.status === "Hoạt động" ? "bg-success" : "bg-secondary";

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="fw-bold text-primary">${acc.username}</td>
            <td>${acc.fullname}</td>
            <td><span class="badge ${roleBadge}">${acc.role}</span></td>
            <td><span class="badge ${statusBadge}">${acc.status}</span></td>
            <td>${acc.date}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editAcc(${index})" title="Sửa"><i class="bi bi-pencil"></i></button>
                <button class="btn btn-sm btn-danger" onclick="deleteAcc(${index})" title="Xóa"><i class="bi bi-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    localStorage.setItem('adminAccounts', JSON.stringify(accounts));
}

// Mở Modal Thêm mới
function openModal() {
    document.getElementById('modalTitle').innerText = "Cấp Tài Khoản Mới";
    document.getElementById('accIndex').value = "";
    
    // Reset form
    document.getElementById('accUsername').value = "";
    document.getElementById('accUsername').disabled = false; // Cho phép nhập username
    document.getElementById('accFullname').value = "";
    document.getElementById('accRole').value = "Nhân viên Bán hàng";
    document.getElementById('accStatus').value = "Hoạt động";
    
    modalInstance.show();
}

// Lưu
function saveAcc() {
    const index = document.getElementById('accIndex').value;
    const username = document.getElementById('accUsername').value;
    const fullname = document.getElementById('accFullname').value;
    const role = document.getElementById('accRole').value;
    const status = document.getElementById('accStatus').value;
    const date = new Date().toISOString().split('T')[0]; // Lấy ngày hôm nay

    if (username === "" || fullname === "") {
        alert("Vui lòng nhập tên đăng nhập và họ tên chủ sở hữu!");
        return;
    }

    if (index === "") {
        // Thêm mới
        // Kiểm tra trùng username
        const exists = accounts.some(acc => acc.username === username);
        if(exists) {
            alert("Tên đăng nhập này đã tồn tại!");
            return;
        }
        accounts.push({ username, fullname, role, status, date });
    } else {
        // Sửa
        const i = parseInt(index);
        // Không cho sửa username (thường là quy tắc hệ thống)
        accounts[i].fullname = fullname;
        accounts[i].role = role;
        accounts[i].status = status;
    }

    renderTable();
    modalInstance.hide();
}

// Sửa
function editAcc(index) {
    const acc = accounts[index];
    document.getElementById('modalTitle').innerText = "Cập Nhật Tài Khoản";
    document.getElementById('accIndex').value = index;
    
    document.getElementById('accUsername').value = acc.username;
    document.getElementById('accUsername').disabled = true; // Không cho sửa username
    document.getElementById('accFullname').value = acc.fullname;
    document.getElementById('accRole').value = acc.role;
    document.getElementById('accStatus').value = acc.status;
    
    modalInstance.show();
}

// Xóa
function deleteAcc(index) {
    if (confirm("Bạn có chắc muốn xóa tài khoản này không?")) {
        accounts.splice(index, 1);
        renderTable();
    }
}