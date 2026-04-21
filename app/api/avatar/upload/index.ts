import { UploadAvatarResponse } from "./types";

export const uploadAvatarRequest = async (
  formData: FormData,
): Promise<UploadAvatarResponse> => {
  const response = await fetch("api/avatar/upload", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const msg =
      (await response.json().catch(() => ({}))).message ??
      "Failed to upload avatar!";
    throw new Error(msg);
  }

  const payload = await response.json();
  if (!payload?.avatarUrl) {
    throw new Error("Failed to upload avatar!");
  }

  return { success: true, avatar: payload.avatarUrl };
};
