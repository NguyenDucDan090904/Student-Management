// URL API (sử dụng JSONPlaceholder làm ví dụ, thay bằng API của bạn nếu có)
const API_URL = 'http://localhost:8080/students';

// Danh sách sinh viên (sẽ được tải từ API)
let students = [];

// Hàm gọi API để lấy danh sách sinh viên
async function fetchStudents() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Không thể tải danh sách sinh viên!');
        const data = await response.json();

        // Giả lập cấu trúc sinh viên từ dữ liệu API
        students = data.map(user => ({
            id: user.id.toString(),
            name: user.name,
            date: '', // JSONPlaceholder không có ngày sinh
            class: `Lớp ${user.id}`, // Giả lập lớp
            department: 'Công Nghệ Thông Tin' // Giả lập khoa
        }));
        renderStudents();
    } catch (error) {
        console.error('Lỗi khi gọi API:', error);
        alert('Lỗi khi tải danh sách sinh viên!');
    }
}

// Hàm hiển thị danh sách sinh viên
function renderStudents() {
    const studentList = document.getElementById('studentList');
    studentList.innerHTML = '';

    students.forEach((student, index) => {
        const row = document.createElement('tr');
        row.className = 'student-table';
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.date || 'Chưa có'}</td>
            <td>${student.class || 'Chưa có'}</td>
            <td>${student.department || 'Chưa có'}</td>
        `;
        row.addEventListener('click', () => editStudent(index));
        studentList.appendChild(row);
    });
}

// Hàm làm mới form
function resetForm() {
    document.getElementById('studentId').value = '';
    document.getElementById('studentName').value = '';
    document.getElementById('studentDate').value = '';
    document.getElementById('studentClass').value = '';
    document.getElementById('studentDepartment').value = '';
    document.getElementById('saveBtn').style.display = 'none';
    document.getElementById('addBtn').style.display = 'inline-block';
    document.getElementById('deleteBtn').style.display = 'none';
    delete document.getElementById('studentForm').dataset.editIndex;
}

// Hàm chỉnh sửa sinh viên
function editStudent(index) {
    const student = students[index];
    document.getElementById('studentId').value = student.id;
    document.getElementById('studentName').value = student.name;
    document.getElementById('studentDate').value = student.date || '';
    document.getElementById('studentClass').value = student.class || '';
    document.getElementById('studentDepartment').value = student.department || '';
    document.getElementById('saveBtn').style.display = 'inline-block';
    document.getElementById('addBtn').style.display = 'none';
    document.getElementById('deleteBtn').style.display = 'inline-block';
    document.getElementById('studentForm').dataset.editIndex = index;
}

// Hàm thêm sinh viên (gửi POST request)
async function addStudent() {
    const id = document.getElementById('studentId').value;
    const name = document.getElementById('studentName').value;
    const date = document.getElementById('studentDate').value;
    const className = document.getElementById('studentClass').value;
    const department = document.getElementById('studentDepartment').value;

    if (!id || !name) {
        alert('Vui lòng nhập mã sinh viên và họ tên!');
        return;
    }

    const newStudent = { id, name, date, class: className, department };
    try {
        console.log('Gửi request POST với dữ liệu:', newStudent); // Debug
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newStudent)
        });
        console.log('Phản hồi từ server:', response); // Debug
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Thêm sinh viên thất bại! Status: ${response.status}, Chi tiết: ${errorText}`);
        }
        const data = await response.json();
        console.log('Dữ liệu trả về:', data); // Debug
        students.push(newStudent); // Cập nhật mảng cục bộ
        resetForm();
        renderStudents();
    } catch (error) {
        console.error('Lỗi khi thêm sinh viên:', error);
        alert(`Lỗi khi thêm sinh viên! Chi tiết: ${error.message}`);
    }
}

// Hàm lưu (cập nhật) sinh viên (gửi PUT request)
async function saveStudent() {
    const index = document.getElementById('studentForm').dataset.editIndex;
    if (index !== undefined) {
        const id = document.getElementById('studentId').value;
        const name = document.getElementById('studentName').value;
        const date = document.getElementById('studentDate').value;
        const className = document.getElementById('studentClass').value;
        const department = document.getElementById('studentDepartment').value;

        if (!id || !name) {
            alert('Vui lòng nhập mã sinh viên và họ tên!');
            return;
        }

        const updatedStudent = { id, name, date, class: className, department };
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedStudent)
            });
            if (!response.ok) throw new Error('Cập nhật sinh viên thất bại!');
            const data = await response.json();
            students[index] = updatedStudent;
            resetForm();
            renderStudents();
        } catch (error) {
            console.error('Lỗi khi cập nhật sinh viên:', error);
            alert('Lỗi khi cập nhật sinh viên!');
        }
    }
}

// Hàm xóa sinh viên (gửi DELETE request)
async function deleteStudent() {
    const index = document.getElementById('studentForm').dataset.editIndex;
    if (index !== undefined) {
        if (confirm('Bạn có chắc muốn xóa sinh viên này?')) {
            const id = students[index].id;
            try {
                const response = await fetch(`${API_URL}/${id}`, {
                    method: 'DELETE'
                });
                if (!response.ok) throw new Error('Xóa sinh viên thất bại!');
                students.splice(index, 1);
                resetForm();
                renderStudents();
            } catch (error) {
                console.error('Lỗi khi xóa sinh viên:', error);
                alert('Lỗi khi xóa sinh viên!');
            }
        }
    }
}

// Gán sự kiện cho các nút
document.getElementById('addBtn').addEventListener('click', addStudent);
document.getElementById('saveBtn').addEventListener('click', saveStudent);
document.getElementById('deleteBtn').addEventListener('click', deleteStudent);
document.getElementById('resetBtn').addEventListener('click', resetForm);

// Khởi tạo trang bằng cách gọi API
fetchStudents();