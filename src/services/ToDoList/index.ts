/**
 * Service cho Danh sách công việc (ToDo List)
 * - Chứa toàn bộ logic xử lý nghiệp vụ (thêm, sửa, xóa, toggle trạng thái...)
 * - Lưu trữ dữ liệu vào localStorage để giữ lại khi reload trang
 * - Pattern tương tự RandomUser service nhưng có thêm localStorage
 */

// Khóa để lưu dữ liệu trong localStorage
const KHOA_LUU_TRU = 'danh_sach_cong_viec';

export class DichVuDanhSachCongViec {
    // Mảng lưu danh sách công việc (dữ liệu chính của service)
    private danhSach: DanhSachCongViec.CongViec[];

    constructor() {
        this.danhSach = [];     // Khởi tạo danh sách rỗng
        this.taiDuLieu();       // Ngay khi tạo service, tải dữ liệu từ localStorage
    }

    /**
     * Tải dữ liệu từ localStorage
     * - Nếu có dữ liệu thì parse JSON thành mảng công việc
     * - Nếu không có dữ liệu hoặc lỗi thì danh sách rỗng
     * - Có kiểm tra SSR (Server Side Rendering) để tránh lỗi khi không có window
     */
    private taiDuLieu(): void {
        try {
            if (typeof window === 'undefined') return; // Nếu chạy SSR thì bỏ qua

            const duLieuLuu = localStorage.getItem(KHOA_LUU_TRU);
            if (duLieuLuu) {
                this.danhSach = JSON.parse(duLieuLuu);
            }
        } catch (loi) {
            console.error('Lỗi khi tải dữ liệu:', loi);
            this.danhSach = [];
        }
    }

    /**
     * Lưu dữ liệu hiện tại vào localStorage
     * - Chuyển mảng công việc thành JSON string
     * - Có kiểm tra SSR để tránh lỗi
     */
    private luuDuLieu(): void {
        try {
            if (typeof window === 'undefined') return;

            localStorage.setItem(KHOA_LUU_TRU, JSON.stringify(this.danhSach));
        } catch (loi) {
            console.error('Lỗi khi lưu dữ liệu:', loi);
        }
    }

    /**
     * Lấy toàn bộ danh sách công việc hiện tại
     * - Trả về bản sao để tránh sửa trực tiếp dữ liệu gốc
     */
    layTatCa(): DanhSachCongViec.CongViec[] {
        return [...this.danhSach];
    }

    /**
     * Kiểm tra nội dung công việc có hợp lệ không
     * - Không được rỗng
     * - Không vượt quá 500 ký tự
     * - Trả về object {hopLe, loi}
     */
    private kiemTraHopLe(noiDung: string): { hopLe: boolean; loi?: string } {
        if (!noiDung || noiDung.trim() === '') {
            return { hopLe: false, loi: 'Vui lòng nhập nội dung công việc!' };
        }

        if (noiDung.trim().length > 500) {
            return { hopLe: false, loi: 'Nội dung không được vượt quá 500 ký tự!' };
        }

        return { hopLe: true };
    }

    /**
     * Thêm công việc mới
     * - Kiểm tra hợp lệ
     * - Tạo object công việc mới với id = timestamp
     * - Push vào danh sách và lưu lại
     */
    them(noiDung: string): DanhSachCongViec.KetQua {
        const kiemTra = this.kiemTraHopLe(noiDung);
        if (!kiemTra.hopLe) {
            return { thanhCong: false, thongBao: kiemTra.loi };
        }

        const congViecMoi: DanhSachCongViec.CongViec = {
            id: Date.now(), // Dùng timestamp làm ID duy nhất
            noiDung: noiDung.trim(),
            daHoanThanh: false,
            ngayTao: new Date().toISOString(), // Lưu ngày tạo
        };

        this.danhSach.push(congViecMoi);
        this.luuDuLieu();

        return { thanhCong: true, thongBao: 'Thêm công việc thành công!', duLieu: congViecMoi };
    }

    /**
     * Cập nhật nội dung công việc theo ID
     * - Kiểm tra hợp lệ
     * - Tìm công việc theo ID
     * - Nếu tìm thấy thì cập nhật nội dung và lưu lại
     */
    capNhat(id: number, noiDung: string): DanhSachCongViec.KetQua {
        const kiemTra = this.kiemTraHopLe(noiDung);
        if (!kiemTra.hopLe) {
            return { thanhCong: false, thongBao: kiemTra.loi };
        }

        const viTri = this.danhSach.findIndex(cv => cv.id === id);
        if (viTri === -1) {
            return { thanhCong: false, thongBao: 'Không tìm thấy công việc!' };
        }

        this.danhSach[viTri].noiDung = noiDung.trim();
        this.luuDuLieu();

        return { thanhCong: true, thongBao: 'Cập nhật thành công!', duLieu: this.danhSach[viTri] };
    }

    /**
     * Xóa công việc theo ID
     * - Tìm công việc theo ID
     * - Nếu tìm thấy thì xóa khỏi danh sách và lưu lại
     */
    xoa(id: number): DanhSachCongViec.KetQua {
        const viTri = this.danhSach.findIndex(cv => cv.id === id);
        if (viTri === -1) {
            return { thanhCong: false, thongBao: 'Không tìm thấy công việc!' };
        }

        this.danhSach.splice(viTri, 1);
        this.luuDuLieu();

        return { thanhCong: true, thongBao: 'Xóa thành công!' };
    }

    /**
     * Chuyển đổi trạng thái hoàn thành/chưa hoàn thành
     * - Tìm công việc theo ID
     * - Nếu tìm thấy thì đảo ngược trạng thái daHoanThanh
     */
    chuyenDoiHoanThanh(id: number): DanhSachCongViec.KetQua {
        const viTri = this.danhSach.findIndex(cv => cv.id === id);
        if (viTri === -1) {
            return { thanhCong: false, thongBao: 'Không tìm thấy công việc!' };
        }

        this.danhSach[viTri].daHoanThanh = !this.danhSach[viTri].daHoanThanh;
        this.luuDuLieu();

        return { thanhCong: true, thongBao: 'Cập nhật trạng thái thành công!', duLieu: this.danhSach[viTri] };
    }

    /**
     * Lấy thống kê số lượng công việc
     * - Tổng số
     * - Số đã hoàn thành
     * - Số chưa hoàn thành
     */
    layThongKe(): DanhSachCongViec.ThongKe {
        const tongSo = this.danhSach.length;
        const daHoanThanh = this.danhSach.filter(cv => cv.daHoanThanh).length;
        const chuaHoanThanh = tongSo - daHoanThanh;

        return { tongSo, daHoanThanh, chuaHoanThanh };
    }

    /**
     * Tìm công việc theo ID
     * - Trả về công việc nếu tìm thấy
     * - Nếu không thì trả về null
     */
    timTheoId(id: number): DanhSachCongViec.CongViec | null {
        return this.danhSach.find(cv => cv.id === id) || null;
    }

    /**
     * Xóa tất cả công việc
     * - Đặt danh sách về mảng rỗng
     * - Lưu lại vào localStorage
     */
    xoaTatCa(): DanhSachCongViec.KetQua {
        this.danhSach = [];
        this.luuDuLieu();

        return { thanhCong: true, thongBao: 'Đã xóa tất cả công việc!' };
    }

    /**
     * Xóa các công việc đã hoàn thành
     * - Lọc danh sách để chỉ giữ lại công việc chưa hoàn thành
     * - Tính số lượng đã xóa để thông báo cho người dùng
     */
    xoaDaHoanThanh(): DanhSachCongViec.KetQua {
        const soLuongTruoc = this.danhSach.length;
        this.danhSach = this.danhSach.filter(cv => !cv.daHoanThanh);
        this.luuDuLieu();

        const soLuongDaXoa = soLuongTruoc - this.danhSach.length;

        return { thanhCong: true, thongBao: `Đã xóa ${soLuongDaXoa} công việc đã hoàn thành!` };
    }
}

// Export một instance duy nhất để dùng trong toàn bộ ứng dụng
export const dichVuDanhSachCongViec = new DichVuDanhSachCongViec();
