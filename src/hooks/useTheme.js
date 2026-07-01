import { useEffect, useState } from "react";

// Custom Hook dùng để quản lý giao diện Light/Dark
function useTheme() {
  // Khởi tạo theme từ localStorage, nếu chưa có thì mặc định là "light"
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  // Mỗi khi theme thay đổi thì lưu lại vào localStorage
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Hàm chuyển đổi giữa Light và Dark
  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  };

  // Trả về theme hiện tại và hàm đổi theme để component sử dụng
  return { theme, toggleTheme };
}

export default useTheme;