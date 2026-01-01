
let mangSoNguyen = [];

// Lưu mảng
function luuMang() {
    const input = document.getElementById('inputArray').value.trim();
    if (!input) {
        document.getElementById('displayArray').innerHTML = 'Vui lòng nhập mảng!';
        return;
    }

    // Tách chuỗi thành mảng
    const arr = input.split(',');
    mangSoNguyen = [];

    // Chuyển từng phần tử thành số nguyên
    for (let i = 0; i < arr.length; i++) {
        const so = parseInt(arr[i].trim());
        if (!isNaN(so)) {
            mangSoNguyen.push(so);
        }
    }

    document.getElementById('displayArray').innerHTML = 'Mảng hiện tại: [' + mangSoNguyen.join(', ') + ']';
}

// Hiển thị input phụ tùy theo chức năng
function hienThiInput() {
    const chucNang = document.getElementById('chonChucNang').value;

    // Ẩn tất cả input phụ
    document.getElementById('inputDoiCho').style.display = 'none';
    document.getElementById('inputMangThuc').style.display = 'none';

    // Hiện input theo chức năng
    if (chucNang === '6') {
        document.getElementById('inputDoiCho').style.display = 'block';
    } else if (chucNang === '9') {
        document.getElementById('inputMangThuc').style.display = 'block';
    }
}

// Thực hiện chức năng được chọn
function thucHien() {
    const chucNang = document.getElementById('chonChucNang').value;
    const ketQua = document.getElementById('ketQua');

    if (!chucNang) {
        ketQua.innerHTML = 'Vui lòng chọn chức năng!';
        return;
    }

    // Kiểm tra mảng (trừ chức năng 9)
    if (chucNang !== '9' && mangSoNguyen.length === 0) {
        ketQua.innerHTML = 'Vui lòng nhập mảng trước!';
        return;
    }

    switch (chucNang) {
        case '1': tongSoDuong(); break;
        case '2': demSoDuong(); break;
        case '3': timSoNhoNhat(); break;
        case '4': timSoDuongNhoNhat(); break;
        case '5': timSoChanCuoi(); break;
        case '6': doiCho(); break;
        case '7': sapXepTangDan(); break;
        case '8': timSoNguyenTo(); break;
        case '9': demSoNguyen(); break;
        case '10': soSanhDuongAm(); break;
    }
}

// 1. Tổng các số dương
function tongSoDuong() {
    let tong = 0;
    for (let i = 0; i < mangSoNguyen.length; i++) {
        if (mangSoNguyen[i] > 0) {
            tong += mangSoNguyen[i];
        }
    }
    document.getElementById('ketQua').innerHTML = 'Tổng các số dương: ' + tong;
}

// 2. Đếm số dương
function demSoDuong() {
    let dem = 0;
    for (let i = 0; i < mangSoNguyen.length; i++) {
        if (mangSoNguyen[i] > 0) {
            dem++;
        }
    }
    document.getElementById('ketQua').innerHTML = 'Số lượng số dương: ' + dem;
}

// 3. Tìm số nhỏ nhất
function timSoNhoNhat() {
    let min = mangSoNguyen[0];
    for (let i = 1; i < mangSoNguyen.length; i++) {
        if (mangSoNguyen[i] < min) {
            min = mangSoNguyen[i];
        }
    }
    document.getElementById('ketQua').innerHTML = 'Số nhỏ nhất: ' + min;
}

// 4. Tìm số dương nhỏ nhất
function timSoDuongNhoNhat() {
    let minDuong = -1;
    for (let i = 0; i < mangSoNguyen.length; i++) {
        if (mangSoNguyen[i] > 0) {
            if (minDuong === -1 || mangSoNguyen[i] < minDuong) {
                minDuong = mangSoNguyen[i];
            }
        }
    }

    if (minDuong === -1) {
        document.getElementById('ketQua').innerHTML = 'Không có số dương trong mảng: -1';
    } else {
        document.getElementById('ketQua').innerHTML = 'Số dương nhỏ nhất: ' + minDuong;
    }
}

// 5. Tìm số chẵn cuối cùng
function timSoChanCuoi() {
    let soChanCuoi = -1;
    for (let i = mangSoNguyen.length - 1; i >= 0; i--) {
        if (mangSoNguyen[i] % 2 === 0) {
            soChanCuoi = mangSoNguyen[i];
            break;
        }
    }

    if (soChanCuoi === -1) {
        document.getElementById('ketQua').innerHTML = 'Không có số chẵn trong mảng: -1';
    } else {
        document.getElementById('ketQua').innerHTML = 'Số chẵn cuối cùng: ' + soChanCuoi;
    }
}

// 6. Đổi chỗ 2 giá trị
function doiCho() {
    const vt1 = parseInt(document.getElementById('viTri1').value);
    const vt2 = parseInt(document.getElementById('viTri2').value);

    if (isNaN(vt1) || isNaN(vt2)) {
        document.getElementById('ketQua').innerHTML = 'Vui lòng nhập đầy đủ 2 vị trí!';
        return;
    }

    if (vt1 < 0 || vt1 >= mangSoNguyen.length || vt2 < 0 || vt2 >= mangSoNguyen.length) {
        document.getElementById('ketQua').innerHTML = 'Vị trí không hợp lệ! (0 đến ' + (mangSoNguyen.length - 1) + ')';
        return;
    }

    const temp = mangSoNguyen[vt1];
    mangSoNguyen[vt1] = mangSoNguyen[vt2];
    mangSoNguyen[vt2] = temp;

    document.getElementById('displayArray').innerHTML = 'Mảng hiện tại: [' + mangSoNguyen.join(', ') + ']';
    document.getElementById('ketQua').innerHTML = 'Đã đổi chỗ vị trí ' + vt1 + ' và ' + vt2;
}

// 7. Sắp xếp tăng dần
function sapXepTangDan() {
    for (let i = 0; i < mangSoNguyen.length - 1; i++) {
        for (let j = i + 1; j < mangSoNguyen.length; j++) {
            if (mangSoNguyen[i] > mangSoNguyen[j]) {
                const temp = mangSoNguyen[i];
                mangSoNguyen[i] = mangSoNguyen[j];
                mangSoNguyen[j] = temp;
            }
        }
    }

    document.getElementById('displayArray').innerHTML = 'Mảng hiện tại: [' + mangSoNguyen.join(', ') + ']';
    document.getElementById('ketQua').innerHTML = 'Đã sắp xếp mảng tăng dần';
}

// Hàm kiểm tra số nguyên tố
function laSoNguyenTo(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// 8. Tìm số nguyên tố đầu tiên
function timSoNguyenTo() {
    let soNguyenTo = -1;
    for (let i = 0; i < mangSoNguyen.length; i++) {
        if (laSoNguyenTo(mangSoNguyen[i])) {
            soNguyenTo = mangSoNguyen[i];
            break;
        }
    }

    if (soNguyenTo === -1) {
        document.getElementById('ketQua').innerHTML = 'Không có số nguyên tố trong mảng: -1';
    } else {
        document.getElementById('ketQua').innerHTML = 'Số nguyên tố đầu tiên: ' + soNguyenTo;
    }
}

// 9. Đếm số nguyên trong mảng số thực
function demSoNguyen() {
    const input = document.getElementById('inputArrayThuc').value.trim();
    if (!input) {
        document.getElementById('ketQua').innerHTML = 'Vui lòng nhập mảng số thực!';
        return;
    }

    // Tách chuỗi thành mảng
    const arr = input.split(',');
    const mangThuc = [];

    // Chuyển từng phần tử thành số thực
    for (let i = 0; i < arr.length; i++) {
        const so = parseFloat(arr[i].trim());
        if (!isNaN(so)) {
            mangThuc.push(so);
        }
    }

    // Đếm số nguyên
    let dem = 0;
    for (let i = 0; i < mangThuc.length; i++) {
        if (Number.isInteger(mangThuc[i])) {
            dem++;
        }
    }

    document.getElementById('ketQua').innerHTML = 'Mảng số thực: [' + mangThuc.join(', ') + ']<br>Số lượng số nguyên: ' + dem;
}

// 10. So sánh số dương và số âm
function soSanhDuongAm() {
    let demDuong = 0;
    let demAm = 0;

    for (let i = 0; i < mangSoNguyen.length; i++) {
        if (mangSoNguyen[i] > 0) {
            demDuong++;
        } else if (mangSoNguyen[i] < 0) {
            demAm++;
        }
    }

    let ketQua = 'Số dương: ' + demDuong + ', Số âm: ' + demAm + '<br>';
    if (demDuong > demAm) {
        ketQua += 'Số dương nhiều hơn';
    } else if (demAm > demDuong) {
        ketQua += 'Số âm nhiều hơn';
    } else {
        ketQua += 'Số dương và số âm bằng nhau';
    }

    document.getElementById('ketQua').innerHTML = ketQua;
}
