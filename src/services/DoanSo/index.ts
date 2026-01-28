/**
 * Service cho Trò chơi đoán số
 * Chứa toàn bộ logic xử lý nghiệp vụ của game
 */
export class DichVuTroChoiDoanSo {
  // Số ngẫu nhiên cần đoán
  private soNgauNhien: number = 0;
  // Số lượt người chơi đã đoán
  private soLuotDaDoan: number = 0;
  // Số lượt tối đa cho phép
  private soLuotToiDa: number = 10;
  // Trạng thái kết thúc trò chơi
  private daKetThuc: boolean = false;

  constructor() {
    // Khi khởi tạo service thì bắt đầu trò chơi mới
    this.khoiTaoTroChoi();
  }

  // Hàm khởi tạo trò chơi: sinh số ngẫu nhiên từ 1–100 và reset trạng thái
  private khoiTaoTroChoi(): void {
    this.soNgauNhien = Math.floor(Math.random() * 100) + 1; // Sinh số ngẫu nhiên
    this.soLuotDaDoan = 0; // Reset số lượt đã đoán
    this.daKetThuc = false; // Đặt trạng thái chưa kết thúc
  }

  // Lấy trạng thái hiện tại của trò chơi
  layTrangThai() {
    return {
      soLuotDaDoan: this.soLuotDaDoan, // Số lượt đã đoán
      soLuotToiDa: this.soLuotToiDa,   // Số lượt tối đa
      daKetThuc: this.daKetThuc,       // Trò chơi đã kết thúc hay chưa
    };
  }

  // Xử lý một lượt đoán số
  doanSo(soDoan: number) {
    // Nếu trò chơi đã kết thúc thì không cho đoán nữa
    if (this.daKetThuc) {
      return { thongBao: 'Trò chơi đã kết thúc!' };
    }

    // Tăng số lượt đã đoán
    this.soLuotDaDoan++;

    // Trường hợp đoán đúng
    if (soDoan === this.soNgauNhien) {
      this.daKetThuc = true;
      return { thongBao: 'Chúc mừng! Bạn đã đoán đúng!' };
    }

    // Trường hợp hết lượt mà chưa đoán đúng
    if (this.soLuotDaDoan >= this.soLuotToiDa) {
      this.daKetThuc = true;
      return {
        thongBao: `Bạn đã hết lượt! Số đúng là ${this.soNgauNhien}.`,
      };
    }

    // Trường hợp đoán sai nhưng vẫn còn lượt
    return {
      thongBao:
        soDoan < this.soNgauNhien
          ? 'Bạn đoán quá thấp!' // Nếu số đoán nhỏ hơn số ngẫu nhiên
          : 'Bạn đoán quá cao!', // Nếu số đoán lớn hơn số ngẫu nhiên
    };
  }

  // Bắt đầu lại trò chơi mới
  choiLai() {
    this.khoiTaoTroChoi();
  }
}

// Tạo một instance duy nhất để dùng trong toàn bộ ứng dụng
export const dichVuTroChoiDoanSo = new DichVuTroChoiDoanSo();
