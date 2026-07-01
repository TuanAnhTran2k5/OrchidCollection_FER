import axios from "axios";

// Tạo một Axios Instance dùng chung cho toàn bộ project
const api = axios.create({
  // Lấy địa chỉ API từ file .env
  baseURL: import.meta.env.VITE_API_URL,
});

// Interceptor sẽ chạy trước mỗi request được gửi đi
api.interceptors.request.use(
  function (config) {
    // Lấy accessToken từ localStorage
    const token = localStorage.getItem("accessToken");

    // Nếu có token thì tự động thêm vào Header Authorization
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    // Trả về cấu hình request để tiếp tục gửi lên server
    return config;
  },
  function (error) {
    // Nếu có lỗi trong quá trình xử lý request thì trả về lỗi
    return Promise.reject(error);
  },
);

// Export để các file service có thể sử dụng
export default api;
