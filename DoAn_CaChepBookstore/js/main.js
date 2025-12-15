window.addEventListener('load', function() {

    // === CHỨC NĂNG 1: CÂN BẰNG CHIỀU CAO BANNER 3 CỘT ===
    function syncBannerHeight() {
        // 1. Tìm khối nội dung ở giữa làm chuẩn
        const middleContent = document.getElementById('content-to-measure');
        // 2. Tìm 2 bức ảnh 2 bên
        const sideImages = document.querySelectorAll('.promo-side-img');

        // Kiểm tra nếu tìm thấy đủ các phần tử
        if (middleContent && sideImages.length > 0) {
            // Đo chiều cao thật của cụm 4 ảnh
            const height = middleContent.offsetHeight;

            // Nếu đo được chiều cao hợp lệ (> 0) thì mới ép size
            if(height > 0){
                sideImages.forEach(function(img) {
                    img.style.height = height + 'px';
                });
                console.log("Đã đồng bộ Banner: " + height + "px");
            }
        }
    }

    // Chạy lần đầu ngay khi tải trang xong
    syncBannerHeight();

    // Chạy lại sau 0.5 giây để đề phòng trường hợp ảnh tải chậm
    setTimeout(syncBannerHeight, 500);

    // Chạy lại khi người dùng co giãn màn hình (Resize)
    window.addEventListener('resize', syncBannerHeight);


    // === (CÁC CHỨC NĂNG KHÁC CHO COMBO/ĐỐI TÁC KHÔNG CẦN JS VÌ ĐÃ CÓ CSS LO LIỆU) ===
    console.log("Main JS đã tải thành công!");
    
});
// === CHỨC NĂNG 2: XỬ LÝ CLICK ẢNH THUMBNAIL TRANG CHI TIẾT (ĐÃ SỬA) ===
function handleProductThumbnails() {
    const mainImage = document.getElementById('mainProductImage');
    // SỬA Ở ĐÂY: Thay class tìm kiếm
    const thumbnails = document.querySelectorAll('.product-thumbnails-vertical .img-thumbnail');

    if (mainImage && thumbnails.length > 0) {
        thumbnails.forEach(function(thumb) {
            thumb.addEventListener('click', function() {
                mainImage.src = this.src;
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
}

// Chạy chức năng này
handleProductThumbnails();


document.addEventListener('DOMContentLoaded', function() {
    
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    };

    const parseCurrency = (str) => {
        return parseInt(str.replace(/[^\d]/g, '')) || 0;
    };

    const updateCartTotal = () => {
        let grandTotal = 0;
        const rows = document.querySelectorAll('tbody tr');
        
        rows.forEach(row => {
            const priceText = row.cells[1].innerText;
            const quantityInput = row.querySelector('input');
            const totalCell = row.cells[3];
            
            const price = parseCurrency(priceText);
            const quantity = parseInt(quantityInput.value);
            
            const lineTotal = price * quantity;
            totalCell.innerText = formatCurrency(lineTotal);
            totalCell.classList.add('fw-bold', 'text-danger');

            grandTotal += lineTotal;
        });

        const summaryBox = document.querySelector('.col-lg-4 .bg-white');
        if(summaryBox) {
            const summarySpans = summaryBox.querySelectorAll('.d-flex .fw-bold');
            if(summarySpans.length > 0) summarySpans[0].innerText = formatCurrency(grandTotal);
            
            const totalSpan = summaryBox.querySelector('.text-danger.fs-4');
            if(totalSpan) totalSpan.innerText = formatCurrency(grandTotal);
        }
    };

    const cartTable = document.querySelector('table');
    if (cartTable) {
        cartTable.addEventListener('click', function(e) {
            
            if (e.target.innerText === '+') {
                const input = e.target.previousElementSibling;
                input.value = parseInt(input.value) + 1;
                updateCartTotal();
            }

            if (e.target.innerText === '-') {
                const input = e.target.nextElementSibling;
                if (parseInt(input.value) > 1) {
                    input.value = parseInt(input.value) - 1;
                    updateCartTotal();
                }
            }

            if (e.target.closest('.bi-trash')) {
                const row = e.target.closest('tr');
                const confirmDelete = confirm('Bạn có chắc muốn xóa sản phẩm này không?');
                if(confirmDelete) {
                    row.remove();
                    updateCartTotal();
                    
                    const badge = document.querySelector('.badge.bg-danger');
                    if(badge) badge.innerText = document.querySelectorAll('tbody tr').length;
                }
            }
        });

        cartTable.addEventListener('change', function(e) {
            if(e.target.tagName === 'INPUT') {
                if(e.target.value < 1) e.target.value = 1;
                updateCartTotal();
            }
        });
    }
});
