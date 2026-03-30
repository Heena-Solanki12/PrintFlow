const RPI_API_BASE = import.meta.env.VITE_RPI_API_URL || "http://10.239.146.227:5000"

export async function uploadFilesToPi(jobId, files) {
  const formData = new FormData();
  formData.append('jobId', jobId);

  files.forEach((file) => {
    formData.append('files', file);
  })

  console.log("Uploading files to Raspberry Pi:", formData);
  console.log("URL:", `${RPI_API_BASE}/upload`);

  try {
    const response = await fetch(`${RPI_API_BASE}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to upload to Raspberry Pi:", error);
    throw error;
  }
}