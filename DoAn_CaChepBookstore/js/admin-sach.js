// Dữ liệu mẫu
const defaultBooks = [
    { id: 101, name: "Hành Trình Của Mèo Yêu Dấu", price: 91000, category: "Văn học", stock: 50, img: "images/meo.jpg" },
    { id: 102, name: "Nhà Giả Kim", price: 75000, category: "Văn học", stock: 120, img: "https://cdn0.fahasa.com/media/catalog/product/i/m/image_195509_1_36793.jpg" },
    { id: 103, name: "Cây Cam Ngọt Của Tôi", price: 86000, category: "Thiếu nhi", stock: 30, img: "images/caycam.jpg" },
    { id: 104, name: "Tuổi Trẻ Đáng Giá Bao Nhiêu", price: 64000, category: "Kỹ năng", stock: 85, img: "images/tuoitre_1.jpg" },
    { id: 105, name: "Đắc Nhân Tâm", price: 56000, category: "Kỹ năng", stock: 200, img: "images/đắc.jpg" },
    { id: 106, name: "Tâm Lý Học Về Tiền", price: 119000, category: "Kinh tế", stock: 45, img: "images/tamlytien_1.jpg" },
    { id: 107, name: "Tôi Thấy Hoa Vàng Trên Cỏ Xanh", price: 127000, category: "Văn học", stock: 60, img: "images/hoavang.jpg" },
    { id: 108, name: "Muôn Kiếp Nhân Sinh", price: 135000, category: "Văn học", stock: 15, img: "https://cdn0.fahasa.com/media/catalog/product/i/m/image_186355.jpg" }
];

// Khởi tạo
let books = JSON.parse(localStorage.getItem('adminBooks')) || defaultBooks;
let modalInstance = null;

document.addEventListener('DOMContentLoaded', function() {
    modalInstance = new bootstrap.Modal(document.getElementById('bookModal'));
    renderTable();
});

// Hàm hiển thị bảng
function renderTable() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = ''; 

    books.forEach((book, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${book.id}</td>
            <td><img src="${book.img}" width="50" class="rounded border" onerror="this.src='images/logo.jpg'"></td>
            <td class="fw-bold">${book.name}</td>
            <td class="text-danger fw-bold">${new Intl.NumberFormat('vi-VN').format(book.price)}₫</td>
            <td><span class="badge bg-info text-dark">${book.category}</span></td>
            <td>${book.stock}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editBook(${index})"><i class="bi bi-pencil"></i></button>
                <button class="btn btn-sm btn-danger" onclick="deleteBook(${index})"><i class="bi bi-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    localStorage.setItem('adminBooks', JSON.stringify(books));
}

// Mở Modal Thêm mới
function openModal() {
    document.getElementById('modalTitle').innerText = "Thêm Sách Mới";
    document.getElementById('bookId').value = "";
    document.getElementById('bookName').value = "";
    document.getElementById('bookPrice').value = "";
    document.getElementById('bookCategory').value = "Văn học";
    document.getElementById('bookStock').value = "10";
    document.getElementById('bookImage').value = "";
    modalInstance.show();
}

// Lưu (Thêm hoặc Sửa)
function saveBook() {
    const id = document.getElementById('bookId').value;
    const name = document.getElementById('bookName').value;
    const price = Number(document.getElementById('bookPrice').value);
    const category = document.getElementById('bookCategory').value;
    const stock = Number(document.getElementById('bookStock').value);
    let img = document.getElementById('bookImage').value;

    if (name === "" || price <= 0) {
        alert("Vui lòng nhập tên sách và giá hợp lệ!");
        return;
    }
    if (img === "") img = "images/logo.jpg";

    if (id === "") {
        const newBook = {
            id: books.length > 0 ? books[books.length - 1].id + 1 : 101,
            name, price, category, stock, img
        };
        books.push(newBook);
    } else {
        const index = parseInt(id);
        books[index].name = name;
        books[index].price = price;
        books[index].category = category;
        books[index].stock = stock;
        books[index].img = img;
    }

    renderTable();
    modalInstance.hide();
}

// Sửa
function editBook(index) {
    const book = books[index];
    document.getElementById('modalTitle').innerText = "Cập Nhật Sách";
    document.getElementById('bookId').value = index;
    document.getElementById('bookName').value = book.name;
    document.getElementById('bookPrice').value = book.price;
    document.getElementById('bookCategory').value = book.category;
    document.getElementById('bookStock').value = book.stock;
    document.getElementById('bookImage').value = book.img;
    modalInstance.show();
}

// Xóa
function deleteBook(index) {
    if (confirm("Bạn có chắc muốn xóa cuốn sách này không?")) {
        books.splice(index, 1);
        renderTable();
    }
}