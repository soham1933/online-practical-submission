import React from "react";
import FileUploader from "../../components/FileUploader";

export default function UploadPractical(){
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Upload Practical</h2>
      <div className="p-4 bg-white/60 dark:bg-slate-800/60 rounded border">
        <FileUploader onUploaded={(r) => console.log("uploaded", r)} />
      </div>
    </div>
  );
}