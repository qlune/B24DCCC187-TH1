import React from 'react';

// Định nghĩa kiểu dữ liệu cho props của form đoán số
interface GuessingGameFormProps {
  value: string;              // Giá trị số mà người chơi nhập vào (input)
  onChange: (value: string) => void; // Hàm xử lý khi người chơi nhập số mới
  onSubmit: () => void;       // Hàm xử lý khi người chơi nhấn nút "Đoán"
  disabled?: boolean;         // Trạng thái khóa input và button (mặc định là false)
}

// Component form đoán số
const GuessingGameForm: React.FC<GuessingGameFormProps> = ({
  value,
  onChange,
  onSubmit,
  disabled = false, // Nếu không truyền thì mặc định là false
}) => {
  // Hàm xử lý khi người chơi nhấn phím Enter trong ô input
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !disabled) {
      onSubmit(); // Gọi hàm đoán số
    }
  };

  return (
    <div>
      {/* Ô nhập số từ 1 đến 100 */}
      <input
        type="number"
        value={value} // Hiển thị giá trị hiện tại
        onChange={(e) => onChange(e.target.value)} // Cập nhật giá trị khi nhập
        onKeyPress={handleKeyPress} // Cho phép nhấn Enter để đoán
        placeholder="Nhập số từ 1 đến 100" // Gợi ý cho người chơi
        disabled={disabled} // Nếu disabled thì không cho nhập
      />
      {/* Nút đoán số */}
      <button onClick={onSubmit} disabled={disabled}>
        Đoán
      </button>
    </div>
  );
};

export default GuessingGameForm;
