# BTTH03 - Quản Lý Sinh Viên

## Giới thiệu

Đây là ứng dụng quản lý danh sách sinh viên xây dựng bằng **HTML, CSS, JavaScript thuần** (Vanilla JS). Ứng dụng tập trung vào **DOM manipulation** và **Event handling** với đầy đủ chức năng CRUD.

## Tính Năng

✅ **Hiển thị danh sách** sinh viên dạng bảng
✅ **Thêm mới** sinh viên via popup form
✅ **Sửa** thông tin sinh viên đã tồn tại
✅ **Xóa** sinh viên (có xác nhận)
✅ **Cập nhật giao diện** ngay lập tức
✅ **Thống kê**: Tổng số sinh viên & Điểm trung bình lớp
✅ **Lưu dữ liệu** bằng localStorage
✅ **Thông báo** kết quả thao tác

## Cấu Trúc File

```
BTTH_03/
├── index.html        # Cấu trúc HTML (tiêu đề, bảng, form, thống kê)
├── style.css         # Styling (responsive, modal, table, form)
├── app.js            # Logic JavaScript (DOM, Events, CRUD, localStorage)
└── README.md         # Tài liệu này
```

## Cấu Trúc Dữ Liệu

Mỗi sinh viên chứa các thuộc tính:

```javascript
{
  maSV: string,        // Mã sinh viên (định danh duy nhất)
  hoTen: string,       // Họ và tên
  ngaySinh: date,      // Ngày sinh (format: YYYY-MM-DD)
  lopHoc: string,      // Lớp học
  diemTB: number,      // Điểm trung bình (0-10)
  email: string        // Địa chỉ email
}
```

## Các Thành Phần DOM Quan Trọng

### Nút và Điều Khiển
- `#btnAdd` - Nút "Thêm Sinh Viên"
- `#modal` - Popup form modal
- `#btnCloseModal`, `#btnCancel` - Nút đóng form
- `#btnSave` - Nút lưu form (submit)

### Dữ Liệu
- `#studentList` - Tbody bảng (nơi render sinh viên)
- `#studentForm` - Form nhập liệu
- Input fields: `#maSV`, `#hoTen`, `#ngaySinh`, `#lopHoc`, `#diemTB`, `#email`

### Thông Báo & Thống Kê
- `#messageBox` - Khu vực hiển thị thông báo
- `#emptyMessage` - Thông báo bảng trống
- `#totalStudents` - Tổng số sinh viên
- `#avgScore` - Điểm trung bình lớp

## Các Hàm Chính

### Render & Cập nhật
- **`renderStudents()`** - Render danh sách sinh viên lên bảng
- **`updateStatistics()`** - Cập nhật thống kê (tổng số, điểm TB)

### Lưu & Tải Dữ Liệu
- **`saveStudents()`** - Lưu mảng sinh viên xuống localStorage
- **`loadStudents()`** - Đọc dữ liệu từ localStorage hoặc tạo mẫu

### Form
- **`openAddForm()`** - Mở form để thêm mới
- **`openEditForm(index)`** - Mở form để sửa sinh viên
- **`resetForm()`** - Reset form về trạng thái ban đầu
- **`closeModal()`** - Đóng popup

### Xử lý Sự Kiện
- **`handleFormSubmit(e)`** - Xử lý submit form (thêm hoặc sửa)
- **`handleDelete(index)`** - Xử lý xóa sinh viên

### Hỗ trợ
- **`showMessage(text, type)`** - Hiển thị thông báo tạm thời
- **`formatDate(dateString)`** - Định dạng ngày (DD/MM/YYYY)

## Hướng Dẫn Sử Dụng

### 1. Thêm Sinh Viên
1. Bấm nút **"+ Thêm Sinh Viên"**
2. Điền đầy đủ thông tin trong form popup
3. Bấm **"Thêm Mới"**
4. Bảng tự động cập nhật, thông báo thành công hiển thị

### 2. Sửa Sinh Viên
1. Tìm dòng sinh viên cần sửa
2. Bấm nút **"Sửa"** trên dòng đó
3. Form sẽ hiển thị dữ liệu cũ (mã SV không cho sửa)
4. Thay đổi thông tin cần sửa
5. Bấm **"Cập Nhật"**
6. Bảng tự động cập nhật

### 3. Xóa Sinh Viên
1. Tìm dòng sinh viên cần xóa
2. Bấm nút **"Xóa"**
3. Hộp xác nhận sẽ hiển thị
4. Bấm **OK** để xác nhận xóa
5. Bảng tự động cập nhật

### 4. Xem Thống Kê
- **Tổng số sinh viên**: Hiển thị ở phần dưới
- **Điểm trung bình lớp**: Tính trung bình cộng điểm TB của tất cả sinh viên

## Kiến Thức DOM & Events Áp Dụng

### DOM Selectors
- `document.getElementById()` - Lấy phần tử theo ID
- `document.querySelector()` - Lấy phần tử theo selector CSS (nếu cần)

### DOM Manipulation
- `.textContent` - Đổi nội dung text
- `.innerHTML` - Đổi nội dung HTML
- `.value` - Lấy/thiết lập giá trị input
- `.disabled` - Disable/enable phần tử
- `.classList.add/remove/toggle()` - Quản lý class CSS

### Events
- `addEventListener('click', ...)` - Bắt sự kiện click
- `addEventListener('submit', ...)` - Bắt sự kiện submit form
- `event.preventDefault()` - Ngăn hành động mặc định

### Array Methods
- `.push()` - Thêm phần tử vào mảng
- `.splice()` - Xóa phần tử khỏi mảng
- `.forEach()` - Duyệt mảng

### localStorage
- `localStorage.setItem(key, value)` - Lưu dữ liệu
- `localStorage.getItem(key)` - Lấy dữ liệu
- `JSON.stringify()` / `JSON.parse()` - Chuyển đổi giữa object và string

## Validation (Tối thiểu)

Form kiểm tra:
- ✅ Không để trống các trường bắt buộc
- ✅ Điểm trung bình phải từ 0-10
- ✅ Mã sinh viên không được trùng
- ✅ Email phải có định dạng hợp lệ (HTML5 validation)

## Dữ Liệu Mẫu

Ứng dụng khởi tạo với 2 sinh viên mẫu:

| Mã SV | Họ và Tên | Ngày Sinh | Lớp | Điểm TB | Email |
|-------|-----------|-----------|-----|---------|-------|
| SV001 | Nguyễn Văn A | 15/01/2005 | K66A | 8.50 | nguyenvana@example.com |
| SV002 | Trần Thị B | 20/06/2005 | K66A | 7.80 | tranthib@example.com |

## Mở Rộng (Tùy Chọn)

Để nâng cấp ứng dụng, bạn có thể thêm:
- ✨ Tìm kiếm sinh viên theo mã hoặc tên
- ✨ Lọc theo lớp học hoặc mức điểm
- ✨ Sắp xếp bảng theo cột
- ✨ Export dữ liệu ra CSV
- ✨ Import dữ liệu từ file
- ✨ Xóa toàn bộ dữ liệu

## Troubleshooting

**Q: Dữ liệu mất sau khi tắt trình duyệt?**
A: localStorage chỉ hoạt động trên cùng một tên miền. Nếu bạn mở file từ `file://`, mỗi lần là một localStorage khác. Dùng local server.

**Q: Form không mở?**
A: Kiểm tra console (F12 > Console) có lỗi gì. Đảm bảo modal có `id="modal"`.

**Q: Nút Sửa/Xóa không hoạt động?**
A: Kiểm tra xem mảng `students` có dữ liệu không, và index có chính xác không.

## Thông Tin Tác Giả

- Bài tập: BTTH03 - K66 - HTML/CSS/JS DOM
- Mục tiêu: Rèn luyện kỹ năng DOM manipulation và Event handling

---

**Chúc bạn học tập vui vẻ! 🎓**
