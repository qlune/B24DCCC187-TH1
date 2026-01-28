import React, { useEffect } from 'react';
import useToDoList from '@/models/todo';   // Custom hook quản lý logic danh sách công việc
import FormCongViec from './Form';        // Component form nhập công việc mới
import ItemCongViec from './Item';        // Component hiển thị từng công việc

// Component chính: Danh sách công việc (ToDo List)
const DanhSachCongViec: React.FC = () => {
    const {
        danhSach,            // Danh sách công việc hiện tại
        noiDung,             // Nội dung công việc đang nhập
        idDangSua,           // ID công việc đang được chỉnh sửa
        setNoiDung,          // Hàm cập nhật nội dung nhập
        taiDanhSach,         // Hàm tải danh sách từ localStorage/service
        themCongViec,        // Hàm thêm công việc mới
        capNhatCongViec,     // Hàm cập nhật công việc
        xoaCongViec,         // Hàm xóa công việc
        chuyenDoiHoanThanh,  // Hàm chuyển trạng thái hoàn thành/chưa hoàn thành
        batDauSua,           // Hàm bắt đầu chỉnh sửa công việc
        huySua,              // Hàm hủy chỉnh sửa
        xoaTatCa,            // Hàm xóa toàn bộ công việc
        layThongKe,          // Hàm lấy thống kê (tổng, hoàn thành, chưa xong)
    } = useToDoList();

    // Khi component mount, tải danh sách công việc
    useEffect(() => {
        taiDanhSach();
    }, []);

    // Lấy thống kê công việc
    const thongKe = layThongKe();

    return (
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
            <h2>📝 Danh sách công việc</h2>

            {/* Form nhập công việc mới */}
            <FormCongViec
                giaTri={noiDung}
                thayDoi={setNoiDung}
                guiDi={themCongViec}
            />

            {/* Hiển thị thống kê */}
            <p>
                Tổng: {thongKe.tongSo} | Hoàn thành: {thongKe.daHoanThanh} | Chưa xong: {thongKe.chuaHoanThanh}
            </p>

            {/* Hiển thị từng công việc trong danh sách */}
            {danhSach.map((cv) => (
                <ItemCongViec
                    key={cv.id}
                    congViec={cv}
                    dangSua={idDangSua === cv.id}          // Kiểm tra xem có đang sửa công việc này không
                    batDauSua={() => batDauSua(cv)}        // Bắt đầu sửa
                    luuSua={capNhatCongViec}               // Lưu chỉnh sửa
                    huySua={huySua}                        // Hủy chỉnh sửa
                    chuyenDoiHoanThanh={chuyenDoiHoanThanh} // Toggle trạng thái hoàn thành
                    xoa={xoaCongViec}                      // Xóa công việc
                />
            ))}

            {/* Nút xóa tất cả công việc nếu danh sách không rỗng */}
            {danhSach.length > 0 && (
                <button onClick={xoaTatCa}>🗑️ Xóa tất cả</button>
            )}
        </div>
    );
};

export default DanhSachCongViec;
