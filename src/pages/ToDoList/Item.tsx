import React, { useState } from 'react';

// Component hiển thị một công việc trong danh sách
const ItemCongViec = ({
    congViec,              // Đối tượng công việc (id, nội dung, trạng thái hoàn thành)
    dangSua,               // Cờ cho biết công việc này có đang được chỉnh sửa không
    batDauSua,             // Hàm bắt đầu chỉnh sửa công việc
    luuSua,                // Hàm lưu nội dung sau khi chỉnh sửa
    huySua,                // Hàm hủy chỉnh sửa
    chuyenDoiHoanThanh,    // Hàm chuyển đổi trạng thái hoàn thành/chưa hoàn thành
    xoa,                   // Hàm xóa công việc
}) => {
    // State lưu nội dung mới khi chỉnh sửa
    const [noiDungMoi, setNoiDungMoi] = useState(congViec.noiDung);

    return (
        <div style={{ marginBottom: 8 }}>
            {/* Checkbox đánh dấu hoàn thành */}
            <input
                type="checkbox"
                checked={congViec.hoanThanh}
                onChange={() => chuyenDoiHoanThanh(congViec.id)}
            />

            {/* Nếu đang chỉnh sửa thì hiển thị input + nút Lưu/Hủy */}
            {dangSua ? (
                <>
                    <input
                        value={noiDungMoi}
                        onChange={(e) => setNoiDungMoi(e.target.value)}
                    />
                    <button onClick={() => luuSua(noiDungMoi)}>Lưu</button>
                    <button onClick={huySua}>Hủy</button>
                </>
            ) : (
                /* Nếu không chỉnh sửa thì hiển thị nội dung + nút Sửa/Xóa */
                <>
                    <span
                        style={{
                            textDecoration: congViec.hoanThanh ? 'line-through' : 'none', // Nếu hoàn thành thì gạch ngang
                            marginLeft: 8,
                        }}
                    >
                        {congViec.noiDung}
                    </span>
                    <button onClick={batDauSua}>✏️</button>
                    <button onClick={() => xoa(congViec.id)}>❌</button>
                </>
            )}
        </div>
    );
};

export default ItemCongViec;
