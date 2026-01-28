// Khai báo module DanhSachCongViec
declare module DanhSachCongViec {
    /**
     * Interface mô tả một công việc trong danh sách
     */
    export interface CongViec {
        id: number;          // ID duy nhất của công việc (thường dùng timestamp hoặc số tự tăng)
        noiDung: string;     // Nội dung mô tả công việc
        daHoanThanh: boolean; // Trạng thái công việc: true = đã hoàn thành, false = chưa hoàn thành
        ngayTao: string;     // Ngày tạo công việc (ISO string)
    }

    /**
     * Interface thống kê số lượng công việc
     */
    export interface ThongKe {
        tongSo: number;       // Tổng số công việc trong danh sách
        daHoanThanh: number;  // Số công việc đã hoàn thành
        chuaHoanThanh: number;// Số công việc chưa hoàn thành
    }

    /**
     * Interface mô tả kết quả trả về sau khi thực hiện một thao tác (thêm, sửa, xóa...)
     */
    export interface KetQua {
        thanhCong: boolean;           // Kết quả thao tác: true = thành công, false = thất bại
        thongBao?: string;            // Thông báo cho người dùng (ví dụ: "Thêm thành công", "Không tìm thấy công việc")
        duLieu?: CongViec | CongViec[]; // Dữ liệu trả về (có thể là 1 công việc hoặc nhiều công việc)
    }
}
