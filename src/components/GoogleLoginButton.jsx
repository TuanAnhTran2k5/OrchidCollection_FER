import { useGoogleLogin } from "@react-oauth/google";
import { useDispatch } from "react-redux";
import { Button } from "react-bootstrap";
import { FcGoogle } from "react-icons/fc";
import { toast } from "react-toastify";

import { loginWithGoogle } from "../redux/authSlice";
import { SUCCESS_MESSAGE } from "../models/successMessage";
import { ERROR_MESSAGE } from "../models/errorMessage";

function GoogleLoginButton() {
  const dispatch = useDispatch();

  // Khởi tạo đăng nhập Google
  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        // Dùng accessToken để lấy thông tin người dùng từ Google
        const response = await fetch(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          }
        );

        const googleUser = await response.json();

        // Tạo object user để lưu vào Redux
        const user = {
          accessToken: tokenResponse.access_token,
          fullName: googleUser.name,
          email: googleUser.email,
          avatarUrl: googleUser.picture,
          loginAt: new Date().toISOString(),
        };

        // Lưu accessToken để Axios tự động gắn vào Authorization Header
        localStorage.setItem("accessToken", tokenResponse.access_token);

        // Lưu thông tin người dùng vào Redux và localStorage
        dispatch(loginWithGoogle(user));

        toast.success(SUCCESS_MESSAGE.LOGIN_SUCCESS);
      } catch (error) {
        toast.error(ERROR_MESSAGE.GOOGLE_LOGIN_FAILED);
      }
    },

    onError: () => {
      toast.error(ERROR_MESSAGE.GOOGLE_LOGIN_FAILED);
    },
  });

  return (
    <Button className="google-btn" onClick={() => login()}>
      <FcGoogle size={22} />
      <span>Sign in with Google</span>
    </Button>
  );
}

export default GoogleLoginButton;