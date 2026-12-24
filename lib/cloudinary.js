
export const uploadToCloudinary = async (file) => {
  if (!file) {
    throw new Error("No image selected");
  }

  const cloudName =
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  const uploadPreset =
    process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error("Cloudinary environment variables missing");
  }

  const fd = new FormData();

  fd.append("file", file);
  fd.append("upload_preset", uploadPreset);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: fd,
    }
  );

  const responseText = await res.text();

  console.log("Cloudinary HTTP Status:", res.status);
  console.log("Cloudinary Response:", responseText);

  let data;

  try {
    data = JSON.parse(responseText);
  } catch {
    throw new Error("Invalid response received from Cloudinary");
  }

  if (!res.ok) {
    throw new Error(
      data?.error?.message || `Upload failed (${res.status})`
    );
  }

  return data.secure_url.replace(
    "/upload/",
    "/upload/f_auto,q_auto/"
  );
};
