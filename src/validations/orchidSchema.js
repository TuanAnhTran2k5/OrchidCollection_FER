import * as Yup from "yup";

// Schema dùng để kiểm tra dữ liệu đầu vào của Orchid Form
export const orchidSchema = Yup.object({
  // Kiểm tra Name: không được để trống
  name: Yup.string().required("Name is required"),

  // Kiểm tra Rating: phải từ 1 đến 5 và bắt buộc nhập
  rating: Yup.number()
    .min(1, "Rating must be at least 1")
    .max(5, "Rating must be at most 5")
    .required("Rating is required"),

  // Kiểm tra Image: phải là URL hợp lệ và không được để trống
  image: Yup.string()
    .url("Image must be a valid URL")
    .required("Image is required"),

  // Kiểm tra Color: không được để trống
  color: Yup.string().required("Color is required"),

  // Kiểm tra Likes: phải lớn hơn hoặc bằng 0 và không được để trống
  numberOfLike: Yup.number()
    .min(0, "Likes must be at least 0")
    .required("Likes is required"),

  // Kiểm tra Origin: không được để trống
  origin: Yup.string().required("Origin is required"),

  // Kiểm tra Category: không được để trống
  category: Yup.string().required("Category is required"),

  // Kiểm tra Clip: phải là URL hợp lệ và không được để trống
  clip: Yup.string()
    .url("Clip must be a valid URL")
    .required("Clip is required"),
});
