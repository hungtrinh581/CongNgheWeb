// ==================== Biến toàn cục ====================
let students = [];
let editingIndex = -1;
const STORAGE_KEY = 'students_data';

// ==================== DOM Elements ====================
const btnAdd = document.getElementById('btnAdd');
const modal = document.getElementById('modal');
const studentForm = document.getElementById('studentForm');
const btnCloseModal = document.getElementById('btnCloseModal');
const btnCancel = document.getElementById('btnCancel');
const studentList = document.getElementById('studentList');
const messageBox = document.getElementById('messageBox');
const modalTitle = document.getElementById('modalTitle');
const btnSave = document.getElementById('btnSave');
const emptyMessage = document.getElementById('emptyMessage');

// ==================== Khởi tạo ====================
document.addEventListener('DOMContentLoaded', function() {
    loadStudents();
    renderStudents();
    updateStatistics();
    attachEventListeners();
});

// ==================== Quản lý sự kiện ====================
function attachEventListeners() {
    // Mở form thêm mới
    btnAdd.addEventListener('click', openAddForm);

    // Đóng form
    btnCloseModal.addEventListener('click', closeModal);
    btnCancel.addEventListener('click', closeModal);

    // Ngoài modal click để đóng (optional)
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Submit form
    studentForm.addEventListener('submit', handleFormSubmit);
}

// ==================== Hàm xử lý sự kiện ====================

/**
 * Mở form thêm mới sinh viên
 */
function openAddForm() {
    editingIndex = -1;
    modalTitle.textContent = 'Thêm Sinh Viên';
    btnSave.textContent = 'Thêm Mới';
    resetForm();
    openModal();
}

/**
 * Mở form để sửa sinh viên
 */
function openEditForm(index) {
    editingIndex = index;
    const student = students[index];
    
    modalTitle.textContent = 'Cập Nhật Sinh Viên';
    btnSave.textContent = 'Cập Nhật';
    
    // Đưa dữ liệu cũ lên form
    document.getElementById('maSV').value = student.maSV;
    document.getElementById('hoTen').value = student.hoTen;
    document.getElementById('ngaySinh').value = student.ngaySinh;
    document.getElementById('lopHoc').value = student.lopHoc;
    document.getElementById('diemTB').value = student.diemTB;
    document.getElementById('email').value = student.email;
    
    // Disable mã SV khi sửa (optional)
    document.getElementById('maSV').disabled = true;
    
    openModal();
}

/**
 * Xử lý submit form (thêm hoặc sửa)
 */
function handleFormSubmit(e) {
    e.preventDefault();

    const maSV = document.getElementById('maSV').value.trim();
    const hoTen = document.getElementById('hoTen').value.trim();
    const ngaySinh = document.getElementById('ngaySinh').value;
    const lopHoc = document.getElementById('lopHoc').value.trim();
    const diemTB = parseFloat(document.getElementById('diemTB').value);
    const email = document.getElementById('email').value.trim();

    // Kiểm tra dữ liệu (tối thiểu)
    if (!maSV || !hoTen || !ngaySinh || !lopHoc || !diemTB || !email) {
        showMessage('Vui lòng điền đầy đủ thông tin!', 'error');
        return;
    }

    if (diemTB < 0 || diemTB > 10) {
        showMessage('Điểm trung bình phải từ 0 đến 10!', 'error');
        return;
    }

    const newStudent = {
        maSV,
        hoTen,
        ngaySinh,
        lopHoc,
        diemTB,
        email
    };

    if (editingIndex === -1) {
        // Thêm mới
        // Kiểm tra mã SV đã tồn tại?
        if (students.some(s => s.maSV === maSV)) {
            showMessage('Mã sinh viên đã tồn tại!', 'error');
            return;
        }
        students.push(newStudent);
        showMessage('Thêm sinh viên thành công!', 'success');
    } else {
        // Sửa
        students[editingIndex] = newStudent;
        showMessage('Cập nhật sinh viên thành công!', 'success');
    }

    saveStudents();
    renderStudents();
    updateStatistics();
    closeModal();
    resetForm();
}

/**
 * Xử lý xóa sinh viên
 */
function handleDelete(index) {
    if (confirm('Bạn có chắc muốn xóa sinh viên này?')) {
        students.splice(index, 1);
        saveStudents();
        renderStudents();
        updateStatistics();
        showMessage('Xóa sinh viên thành công!', 'success');
    }
}

/**
 * Mở modal
 */
function openModal() {
    modal.classList.add('show');
}

/**
 * Đóng modal
 */
function closeModal() {
    modal.classList.remove('show');
    resetForm();
}

/**
 * Hiển thị thông báo
 */
function showMessage(text, type) {
    messageBox.textContent = text;
    messageBox.className = `message-box show ${type}`;
    
    // Tự động ẩn sau 3 giây
    setTimeout(() => {
        messageBox.classList.remove('show');
    }, 3000);
}

// ==================== Render dữ liệu ====================

/**
 * Render danh sách sinh viên ra bảng
 */
function renderStudents() {
    studentList.innerHTML = '';

    if (students.length === 0) {
        emptyMessage.classList.add('show');
        return;
    }

    emptyMessage.classList.remove('show');

    students.forEach((student, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.maSV}</td>
            <td>${student.hoTen}</td>
            <td>${formatDate(student.ngaySinh)}</td>
            <td>${student.lopHoc}</td>
            <td>${student.diemTB.toFixed(2)}</td>
            <td>${student.email}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-success" onclick="openEditForm(${index})">Sửa</button>
                    <button class="btn btn-danger" onclick="handleDelete(${index})">Xóa</button>
                </div>
            </td>
        `;
        studentList.appendChild(row);
    });
}

/**
 * Cập nhật thống kê
 */
function updateStatistics() {
    const total = students.length;
    let totalScore = 0;

    students.forEach(student => {
        totalScore += student.diemTB;
    });

    const avgScore = total > 0 ? (totalScore / total).toFixed(2) : 0;

    document.getElementById('totalStudents').textContent = total;
    document.getElementById('avgScore').textContent = avgScore;
}

// ==================== Quản lý dữ liệu localStorage ====================

/**
 * Lưu dữ liệu xuống localStorage
 */
function saveStudents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

/**
 * Đọc dữ liệu từ localStorage
 */
function loadStudents() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
        students = JSON.parse(data);
    } else {
        // Dữ liệu mẫu nếu chưa có
        students = [
            {
                maSV: 'SV001',
                hoTen: 'Nguyễn Văn A',
                ngaySinh: '2005-01-15',
                lopHoc: 'K66A',
                diemTB: 8.5,
                email: 'nguyenvana@example.com'
            },
            {
                maSV: 'SV002',
                hoTen: 'Trần Thị B',
                ngaySinh: '2005-06-20',
                lopHoc: 'K66A',
                diemTB: 7.8,
                email: 'tranthib@example.com'
            }
        ];
        saveStudents();
    }
}

// ==================== Hàm hỗ trợ ====================

/**
 * Định dạng ngày tháng
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

/**
 * Reset form về trạng thái ban đầu
 */
function resetForm() {
    studentForm.reset();
    document.getElementById('maSV').disabled = false;
    editingIndex = -1;
    btnSave.textContent = 'Thêm Mới';
    modalTitle.textContent = 'Thêm Sinh Viên';
}
