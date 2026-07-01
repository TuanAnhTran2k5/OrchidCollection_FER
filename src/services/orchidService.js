import api from "../configs/api";

// Lấy danh sách tất cả Orchid
export async function getOrchids() {
  const response = await api.get("/orchids");
  return response.data;
}

// Lấy thông tin Orchid theo ID
export async function getOrchidById(id) {
  const response = await api.get(`/orchids/${id}`);
  return response.data;
}

// Tạo mới một Orchid
export async function createOrchid(data) {
  const response = await api.post("/orchids", data);
  return response.data;
}

// Cập nhật thông tin Orchid theo ID
export async function updateOrchid(id, data) {
  const response = await api.put(`/orchids/${id}`, data);
  return response.data;
}

// Xóa Orchid theo ID
export async function deleteOrchid(id) {
  const response = await api.delete(`/orchids/${id}`);
  return response.data;
}
