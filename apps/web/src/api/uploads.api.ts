import { http } from "./http";

export async function uploadImage(file: File) {
  const formData = new FormData();
  formData.append("image", file);

  const { data } = await http.post<{ imageUrl: string }>(
    "/api/uploads/image",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    }
  );

  return data.imageUrl;
}