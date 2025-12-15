// Dữ liệu mẫu phiếu nhập
const defaultImports = [
    { id: "PN001", supplier: "NXB Nhã Nam", staff: "Đào Hậu Phương", date: "2025-11-20", total: 15000000, note: "Nhập sách văn học mới" },
    { id: "PN002", supplier: "NXB Kim Đồng", staff: "Trần Văn Kho", date: "2025-11-18", total: 8500000, note: "Truyện tranh Conan, Doraemon" },
    { id: "PN003", supplier: "Đinh Tị Books", staff: "Đào Hậu Phương", date: "2025-11-15", total: 5200000, note: "Sách tương tác thiếu nhi" }
];

// Khởi tạo
let imports = JSON.parse(localStorage.getItem('adminImports')) || defaultImports;
let modalInstance = null;

document.addEventListener('DOMContentLoaded', function() {
    modalInstance = new bootstrap.Modal(document.getElementById('importModal'));
    renderTable();
});

// Hàm hiển thị bảng
function renderTable() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = ''; 

    imports.forEach((item, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="fw-bold text-primary">#${item.id}</td>
            <td class="fw-bold">${item.supplier}</td>
            <td>${item.staff}</td>
            <td>${item.date}</td>
            <td class="text-danger fw-bold">${new Intl.NumberFormat('vi-VN').format(item.total)}₫</td>
            <td>${item.note}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editImport(${index})" title="Sửa"><i class="bi bi-pencil"></i></button>
                <button class="btn btn-sm btn-danger" onclick="deleteImport(${index})" title="Xóa"><i class="bi bi-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    localStorage.setItem('adminImports', JSON.stringify(imports));
}

// Mở Modal Thêm mới
function openModal() {
    document.getElementById('modalTitle').innerText = "Tạo Phiếu Nhập Mới";
    document.getElementById('importIndex').value = "";
    
    // Reset form
    document.getElementById('impSupplier').value = "";
    document.getElementById('impStaff').value = "Đào Hậu Phương"; // Mặc định người đang đăng nhập
    document.getElementById('impDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('impTotal').value = "";
    document.getElementById('impNote').value = "";
    
    modalInstance.show();
}

// Lưu
function saveImport() {
    const index = document.getElementById('importIndex').value;
    const supplier = document.getElementById('impSupplier').value;
    const staff = document.getElementById('impStaff').value;
    const date = document.getElementById('impDate').value;
    const total = Number(document.getElementById('impTotal').value);
    const note = document.getElementById('impNote').value;

    if (supplier === "" || total <= 0) {
        alert("Vui lòng nhập Nhà cung cấp và Tổng tiền hợp lệ!");
        return;
    }

    if (index === "") {
        // Thêm mới (Tự sinh ID PNxxx)
        const newId = "PN" + String(imports.length + 1).padStart(3, '0');
        imports.unshift({ id: newId, supplier, staff, date, total, note });
    } else {
        // Sửa
        const i = parseInt(index);
        imports[i].supplier = supplier;
        imports[i].staff = staff;
        imports[i].date = date;
        imports[i].total = total;
        imports[i].note = note;
    }

    renderTable();
    modalInstance.hide();
}

// Sửa
function editImport(index) {
    const item = imports[index];
    document.getElementById('modalTitle').innerText = "Cập Nhật Phiếu Nhập " + item.id;
    document.getElementById('importIndex').value = index;
    
    document.getElementById('impSupplier').value = item.supplier;
    document.getElementById('impStaff').value = item.staff;
    document.getElementById('impDate').value = item.date;
    document.getElementById('impTotal').value = item.total;
    document.getElementById('impNote').value = item.note;
    
    modalInstance.show();
}

// Xóa
function deleteImport(index) {
    if (confirm("Bạn có chắc muốn xóa phiếu nhập này không?")) {
        imports.splice(index, 1);
        renderTable();
    }
}