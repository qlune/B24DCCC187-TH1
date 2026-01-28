import { useState } from 'react';
import { dichVuDanhSachCongViec } from '@/services/ToDoList';

/**
 * Custom Hook cho Danh sách công việc (ToDo List)
 * Quản lý thêm, sửa, xóa, chuyển trạng thái và thống kê công việc
 */
export default () => {
    // Danh sách công việc
    const [danhSach, setDanhSach] = useState<DanhSachCongViec.CongViec[]>([]);
    // Nội dung công việc mới (text input)
    const [noiDung, setNoiDung] = useState<string>('');
    // ID công việc đang được chỉnh sửa
    const [idDangSua, setIdDangSua] = useState<number | null>(null);
    // Công việc đang được chỉnh sửa (object)
    const [congViecDangSua, setCongViecDangSua] = useState<DanhSachCongViec.CongViec | undefined>();
    // Trạng thái hiển thị modal chỉnh sửa
    const [hienThiModal, setHienThiModal] = useState<boolean>(false);

    /**
     * Lấy toàn bộ danh sách công việc từ localStorage
     */
    const taiDanhSach = () => {
        const duLieuLocal = dichVuDanhSachCongViec.layTatCa();
        setDanhSach(duLieuLocal);
    };

    /**
     * Thêm công việc mới
     */
    const themCongViec = () => {
        const ketQua = dichVuDanhSachCongViec.them(noiDung);
        
        if (ketQua.thanhCong) {
            taiDanhSach(); // Cập nhật lại danh sách
            setNoiDung(''); // Reset input
            return true;
        } else {
            alert(ketQua.thongBao); // Báo lỗi nếu thêm thất bại
            return false;
        }
    };

    /**
     * Cập nhật nội dung công việc theo ID
     */
    const capNhatCongViec = (id: number, noiDungMoi: string) => {
        const ketQua = dichVuDanhSachCongViec.capNhat(id, noiDungMoi);
        
        if (ketQua.thanhCong) {
            taiDanhSach(); // Refresh danh sách
            setIdDangSua(null); // Reset trạng thái sửa
            setCongViecDangSua(undefined);
            return true;
        } else {
            alert(ketQua.thongBao);
            return false;
        }
    };

    /**
     * Xóa công việc theo ID
     */
    const xoaCongViec = (id: number) => {
        if (window.confirm('Bạn có chắc muốn xóa công việc này?')) {
            const ketQua = dichVuDanhSachCongViec.xoa(id);
            
            if (ketQua.thanhCong) {
                taiDanhSach();
                return true;
            } else {
                alert(ketQua.thongBao);
                return false;
            }
        }
        return false;
    };

    /**
     * Chuyển đổi trạng thái hoàn thành (done/undone)
     */
    const chuyenDoiHoanThanh = (id: number) => {
        const ketQua = dichVuDanhSachCongViec.chuyenDoiHoanThanh(id);
        
        if (ketQua.thanhCong) {
            taiDanhSach();
            return true;
        } else {
            alert(ketQua.thongBao);
            return false;
        }
    };

    /**
     * Bắt đầu chỉnh sửa công việc (mở modal)
     */
    const batDauSua = (congViec: DanhSachCongViec.CongViec) => {
        setIdDangSua(congViec.id);
        setCongViecDangSua(congViec);
        setHienThiModal(true);
    };

    /**
     * Hủy chỉnh sửa (đóng modal)
     */
    const huySua = () => {
        setIdDangSua(null);
        setCongViecDangSua(undefined);
        setHienThiModal(false);
    };

    /**
     * Xóa toàn bộ công việc
     */
    const xoaTatCa = () => {
        if (window.confirm('Bạn có chắc muốn xóa tất cả công việc?')) {
            const ketQua = dichVuDanhSachCongViec.xoaTatCa();
            
            if (ketQua.thanhCong) {
                taiDanhSach();
                return true;
            } else {
                alert(ketQua.thongBao);
                return false;
            }
        }
        return false;
    };

    /**
     * Lấy thống kê (ví dụ: tổng số, số đã hoàn thành, số chưa hoàn thành)
     */
    const layThongKe = (): DanhSachCongViec.ThongKe => {
        return dichVuDanhSachCongViec.layThongKe();
    };

    // Trả về các state và hàm để component khác sử dụng
    return {
        danhSach,
        noiDung,
        idDangSua,
        congViecDangSua,
        hienThiModal,
        setDanhSach,
        setNoiDung,
        setIdDangSua,
        setCongViecDangSua,
        setHienThiModal,
        taiDanhSach,
        themCongViec,
        capNhatCongViec,
        xoaCongViec,
        chuyenDoiHoanThanh,
        batDauSua,
        huySua,
        xoaTatCa,
        layThongKe,
    };
};
