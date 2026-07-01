import { createSlice } from "@reduxjs/toolkit";

// State ban đầu của Redux
const initialState = {
  // Lấy thông tin user từ localStorage nếu đã đăng nhập trước đó
  // Nếu không có thì gán là null
  user: JSON.parse(localStorage.getItem("user")) || null,
};

// Tạo authSlice để quản lý chức năng đăng nhập / đăng xuất
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Đăng nhập bằng Google
    loginWithGoogle: (state, action) => {
      // Lưu thông tin user vào Redux Store
      state.user = action.payload;

      // Đồng thời lưu vào localStorage để không bị mất khi F5
      localStorage.setItem("user", JSON.stringify(action.payload));
    },

    // Đăng xuất
    logout: (state) => {
      // Xóa user khỏi Redux Store
      state.user = null;

      // Xóa dữ liệu đã lưu trên trình duyệt
      localStorage.removeItem("user");
      localStorage.removeItem("accessToken");
    },
  },
});

// Export các action để component có thể dispatch()
export const { loginWithGoogle, logout } = authSlice.actions;

// Export reducer để đưa vào Redux Store
export default authSlice.reducer;
