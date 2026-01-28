import { useState } from 'react';
import { dichVuTroChoiDoanSo } from '@/services/DoanSo';
import type { TrangThaiTroChoi } from '@/services/typings';

// Hook quản lý trò chơi đoán số
export default function useDoanSo() {
  // Số mà người chơi nhập vào
  const [soDoan, setSoDoan] = useState('');

  // Thông báo hiển thị cho người chơi
  const [thongBao, setThongBao] = useState(
    'Hệ thống đã sinh số ngẫu nhiên từ 1 đến 100.'
  );

  // Trạng thái trò chơi (ví dụ: đang chơi, thắng, thua)
  const [trangThai, setTrangThai] = useState<TrangThaiTroChoi>(
    dichVuTroChoiDoanSo.layTrangThai()
  );

  // Cập nhật số đoán khi người chơi nhập
  const thayDoiSoDoan = (value: string) => {
    setSoDoan(value);
  };

  // Xử lý khi người chơi nhấn nút "Đoán"
  const xuLyDoanSo = () => {
    const so = Number(soDoan); // Chuyển chuỗi nhập thành số
    if (isNaN(so)) return; // Nếu không phải số thì bỏ qua

    // Gọi service để kiểm tra kết quả đoán
    const ketQua = dichVuTroChoiDoanSo.doanSo(so);

    // Cập nhật thông báo và trạng thái trò chơi
    setThongBao(ketQua.thongBao);
    setTrangThai(dichVuTroChoiDoanSo.layTrangThai());

    // Reset ô nhập về rỗng
    setSoDoan('');
  };

  // Bắt đầu lại trò chơi mới
  const choiLai = () => {
    dichVuTroChoiDoanSo.choiLai(); // Reset trong service
    setTrangThai(dichVuTroChoiDoanSo.layTrangThai()); // Cập nhật trạng thái
    setThongBao('Trò chơi mới bắt đầu!'); // Thông báo mới
    setSoDoan(''); // Reset ô nhập
  };

  // Trả về các giá trị và hàm để dùng trong component
  return {
    soDoan,
    thongBao,
    trangThai,
    thayDoiSoDoan,
    xuLyDoanSo,
    choiLai,
  };
}
