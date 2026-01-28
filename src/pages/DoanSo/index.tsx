import useDoanSo from '@/models/doanso'; // Import custom hook quản lý logic trò chơi đoán số
import GuessingGameForm from './Form';   // Import component form nhập số đoán

// Component chính của trò chơi đoán số
const TroChoiDoanSo = () => {
  // Lấy state và hàm xử lý từ hook useDoanSo
  const {
    trangThai,      // Trạng thái trò chơi (số lượt đoán, đã kết thúc hay chưa...)
    soDoan,         // Giá trị số mà người chơi nhập
    thongBao,       // Thông báo hiển thị (ví dụ: "Số bạn đoán nhỏ hơn...")
    thayDoiSoDoan,  // Hàm cập nhật số đoán khi người chơi nhập
    xuLyDoanSo,     // Hàm xử lý khi người chơi nhấn nút đoán
    choiLai,        // Hàm bắt đầu lại trò chơi mới
  } = useDoanSo();

  return (
    <div>
      <h1>Trò chơi đoán số</h1>

      {/* Hiển thị thông báo cho người chơi */}
      <p>{thongBao}</p>

      {/* Hiển thị số lượt đoán hiện tại / số lượt tối đa */}
      <p>
        Lượt đoán: {trangThai.soLuotDaDoan}/{trangThai.soLuotToiDa}
      </p>

      {/* Nếu trò chơi chưa kết thúc thì hiển thị form nhập số đoán */}
      {!trangThai.daKetThuc && (
        <GuessingGameForm
          value={soDoan}             // Giá trị số nhập
          onChange={thayDoiSoDoan}   // Hàm xử lý khi nhập số
          onSubmit={xuLyDoanSo}      // Hàm xử lý khi nhấn nút đoán
        />
      )}

      {/* Nếu trò chơi đã kết thúc thì hiển thị nút "Chơi lại" */}
      {trangThai.daKetThuc && (
        <button onClick={choiLai}>Chơi lại</button>
      )}
    </div>
  );
};

export default TroChoiDoanSo;
