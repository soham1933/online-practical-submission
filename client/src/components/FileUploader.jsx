import React, { useState } from "react";
import { uploadSubmission } from "../api/submissionAPI";

export default function FileUploader({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await uploadSubmission(fd);
      onUploaded && onUploaded(res);
      alert("Uploaded");
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="flex items-center gap-3" onSubmit={submit}>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button className="px-3 py-1 bg-indigo-600 text-white rounded" disabled={!file || loading}>{loading ? "Uploading..." : "Upload"}</button>
    </form>
  );
}