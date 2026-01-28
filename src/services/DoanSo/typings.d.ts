// Interface mô tả trạng thái hiện tại của trò chơi đoán số
export interface TrangThaiTroChoi {
  soLuotDaDoan: number; // Số lượt người chơi đã đoán
  soLuotToiDa: number;  // Số lượt tối đa cho phép
  daKetThuc: boolean;   // Trò chơi đã kết thúc hay chưa (true/false)
}

// Interface mô tả kết quả của một lần đoán số
export interface KetQuaDoan {
  thongBao: string; // Thông báo gửi cho người chơi (ví dụ: "Bạn đoán quá thấp!")
  dungKhong: boolean; // Kết quả đoán: true nếu đúng, false nếu sai
}
