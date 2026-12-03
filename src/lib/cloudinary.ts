export type CloudinaryUploadResult = { secure_url: string; public_id: string };

export async function uploadToCloudinary(file: File): Promise<CloudinaryUploadResult> {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
  if (!cloudName || !uploadPreset) throw new Error("Cloudinary environment variables are not configured in Vercel.");
  if (!file.type.startsWith("image/") || file.size > 10 * 1024 * 1024) throw new Error("Choose an image smaller than 10 MB.");
  const form = new FormData();
  form.append("file", file);
  form.append("upload_preset", uploadPreset);
  form.append("folder", "mo-fashions/products");
  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, { method: "POST", body: form });
  if (!response.ok) throw new Error("Cloudinary upload failed. Check the upload preset and Vercel environment variables.");
  return response.json();
}
