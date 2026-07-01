import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { ROUTE } from "../models/routerPath";

// Component dùng để bảo vệ các trang cần đăng nhập
function ProtectedRoute({ children }) {
  // Lấy thông tin user từ Redux Store
  const user = useSelector((state) => state.auth.user);

  // Nếu chưa đăng nhập thì chuyển về trang Home
  if (!user) {
    return <Navigate to={ROUTE.HOME} replace />;
  }

  // Nếu đã đăng nhập thì hiển thị component con
  return children;
}

export default ProtectedRoute;
