import React from 'react';

// Định nghĩa kiểu dữ liệu cho props của FormCongViec
interface Props {
    giaTri: string;          // Giá trị hiện tại của ô input (nội dung công việc)
    thayDoi: (v: string) => void; // Hàm xử lý khi người dùng nhập nội dung mới
    guiDi: () => void;       // Hàm xử lý khi người dùng nhấn nút "Thêm"
}

// Component FormCongViec: form nhập công việc mới
const FormCongViec: React.FC<Props> = ({
    giaTri,
    thayDoi,
    guiDi,
}) => {
    return (
        <div style={{ marginBottom: 16 }}>
            {/* Ô nhập nội dung công việc */}
            <input
                value={giaTri} // Hiển thị giá trị hiện tại
                onChange={(e) => thayDoi(e.target.value)} // Cập nhật giá trị khi nhập
                placeholder="Nhập công việc..." // Gợi ý cho người dùng
                style={{ width: '70%', marginRight: 8 }} // Style đơn giản
            />
            {/* Nút thêm công việc */}
            <button onClick={guiDi}>➕ Thêm</button>
        </div>
    );
};

export default FormCongViec;
