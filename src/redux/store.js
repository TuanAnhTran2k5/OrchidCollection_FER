import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";

// Tạo Redux Store để quản lý state của toàn bộ ứng dụng
export const store = configureStore({
  reducer: {
    // Quản lý state đăng nhập (auth)
    auth: authReducer,
  },
});
