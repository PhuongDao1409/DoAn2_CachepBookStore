// 1. Dữ liệu mẫu đơn hàng
const defaultOrders = [
    { id: "DH8825", customer: "Phan Văn Hùng", date: "2025-11-23", total: 47000, payment: "COD", status: "Chờ xử lý", note: "1 Conan tập 100, 1 Doraemon" },
    { id: "DH8824", customer: "Nguyễn Thu Hà", date: "2025-11-23", total: 190000, payment: "VNPAY", status: "Chờ xử lý", note: "Combo Xứ Sở Muôn Thú" },
    { id: "DH8823", customer: "Trần Bảo Ngọc", date: "2025-11-22", total: 550000, payment: "Chuyển khoản", status: "Đang giao", note: "Trọn bộ Harry Potter" },
    { id: "DH8822", customer: "Lê Minh Tuấn", date: "2025-11-21", total: 25000, payment: "COD", status: "Đang giao", note: "1 One Piece tập mới" },
    { id: "DH8821", customer: "Nguyễn Văn An", date: "2025-11-20", total: 166000, payment: "COD", status: "Hoàn thành", note: "2 Mèo Yêu Dấu" },
    { id: "DH8820", customer: "Trần Thị Bích", date: "2025-11-19", total: 500000, payment: "Chuyển khoản", status: "Hoàn thành", note: "Sách giáo khoa + VPP" },
    { id: "DH8819", customer: "Lê Văn Cao", date: "2025-11-18", total: 250000, payment: "COD", status: "Hoàn thành", note: "Sách kinh tế" },
    { id: "DH8818", customer: "Phạm Thị Dịu", date: "2025-11-15", total: 1200000, payment: "VNPAY", status: "Đã hủy", note: "Khách đổi ý không mua nữa" }
];

// Khởi tạo
let orders = JSON.parse(localStorage.getItem('adminOrders')) || defaultOrders;
let currentFilter = 'all'; 
let modalInstance = null;

document.addEventListener('DOMContentLoaded', function() {
    modalInstance = new bootstrap.Modal(document.getElementById('orderModal'));
    renderTable();
});

// 2. Hàm hiển thị bảng
function renderTable() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = ''; 

    const filteredOrders = orders.filter(order => {
        if (currentFilter === 'all') return true;
        return order.status === currentFilter;
    });

    filteredOrders.forEach((order) => {
        const originalIndex = orders.findIndex(o => o.id === order.id);

        let statusBadge = 'bg-secondary';
        if (order.status === 'Chờ xử lý') statusBadge = 'bg-warning text-dark';
        else if (order.status === 'Đang giao') statusBadge = 'bg-info text-dark';
        else if (order.status === 'Hoàn thành') statusBadge = 'bg-success';
        else if (order.status === 'Đã hủy') statusBadge = 'bg-danger';

        let payBadge = order.payment === 'COD' ? 'bg-secondary' : 'bg-primary';

        // Hiển thị note ngay dưới tên khách
        const displayNote = order.note ? `<div class="text-muted small fst-italic mt-1"><i class="bi bi-info-circle me-1"></i>${order.note}</div>` : '';

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="fw-bold text-primary">#${order.id}</td>
            <td class="fw-bold">
                ${order.customer}
                ${displayNote}
            </td>
            <td>${order.date}</td>
            <td class="text-danger fw-bold">${new Intl.NumberFormat('vi-VN').format(order.total)}₫</td>
            <td><span class="badge ${payBadge}">${order.payment}</span></td>
            <td><span class="badge ${statusBadge}">${order.status}</span></td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editOrder(${originalIndex})" title="Cập nhật"><i class="bi bi-pencil"></i></button>
                <button class="btn btn-sm btn-danger" onclick="deleteOrder(${originalIndex})" title="Xóa"><i class="bi bi-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    localStorage.setItem('adminOrders', JSON.stringify(orders));
}

// 3. Hàm xử lý bộ lọc
function filterOrders(status, btn) {
    currentFilter = status;
    const buttons = document.querySelectorAll('#filter-buttons button');
    buttons.forEach(b => {
        b.classList.remove('btn-teal');
        b.classList.add('btn-outline-secondary');
    });
    btn.classList.remove('btn-outline-secondary');
    btn.classList.add('btn-teal');
    renderTable();
}

// 4. Mở Modal Thêm mới (ĐÃ CẬP NHẬT RESET NOTE)
function openModal() {
    document.getElementById('modalTitle').innerText = "Tạo Đơn Hàng Mới";
    document.getElementById('orderIndex').value = "";
    
    document.getElementById('orderCustomer').value = "";
    document.getElementById('orderDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('orderTotal').value = "";
    document.getElementById('orderPayment').value = "COD";
    document.getElementById('orderStatus').value = "Chờ xử lý";
    document.getElementById('orderNote').value = ""; // Reset ô ghi chú
    
    modalInstance.show();
}

// 5. Lưu (ĐÃ CẬP NHẬT LƯU NOTE)
function saveOrder() {
    const index = document.getElementById('orderIndex').value;
    const customer = document.getElementById('orderCustomer').value;
    const date = document.getElementById('orderDate').value;
    const total = Number(document.getElementById('orderTotal').value);
    const payment = document.getElementById('orderPayment').value;
    const status = document.getElementById('orderStatus').value;
    const note = document.getElementById('orderNote').value; // Lấy giá trị ghi chú

    if (customer === "" || total <= 0) {
        alert("Vui lòng nhập tên khách và tổng tiền hợp lệ!");
        return;
    }

    if (index === "") {
        // Thêm mới
        const newId = "DH" + Math.floor(Math.random() * 9000 + 1000);
        orders.unshift({ id: newId, customer, date, total, payment, status, note }); 
    } else {
        // Sửa
        const i = parseInt(index);
        orders[i].customer = customer;
        orders[i].date = date;
        orders[i].total = total;
        orders[i].payment = payment;
        orders[i].status = status;
        orders[i].note = note; // Cập nhật ghi chú
    }

    renderTable();
    modalInstance.hide();
}

// 6. Sửa (ĐÃ CẬP NHẬT HIỂN THỊ NOTE CŨ)
function editOrder(index) {
    const order = orders[index];
    document.getElementById('modalTitle').innerText = "Cập Nhật Đơn Hàng " + order.id;
    document.getElementById('orderIndex').value = index;
    
    document.getElementById('orderCustomer').value = order.customer;
    document.getElementById('orderDate').value = order.date;
    document.getElementById('orderTotal').value = order.total;
    document.getElementById('orderPayment').value = order.payment;
    document.getElementById('orderStatus').value = order.status;
    document.getElementById('orderNote').value = order.note || ""; // Hiển thị ghi chú cũ
    
    modalInstance.show();
}

// 7. Xóa
function deleteOrder(index) {
    if (confirm("Bạn có chắc muốn xóa đơn hàng này không?")) {
        orders.splice(index, 1);
        renderTable();
    }
}