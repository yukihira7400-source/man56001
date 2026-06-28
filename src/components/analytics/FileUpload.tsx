"use client";

import { useCallback, useState, useRef } from "react";
import { UploadCloud, FileSpreadsheet, File, X, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/shared/GlassCard";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/utils";

export function FileUpload() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.name.match(/\.(xlsx|xls|csv)$/i)) {
        setFile(droppedFile);
        setUploadComplete(false);
      } else {
        alert("Chỉ chấp nhận file Excel (.xlsx, .xls) hoặc CSV");
      }
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.name.match(/\.(xlsx|xls|csv)$/i)) {
        setFile(selectedFile);
        setUploadComplete(false);
      } else {
        alert("Chỉ chấp nhận file Excel (.xlsx, .xls) hoặc CSV");
      }
    }
  };

  const handleUpload = () => {
    if (!file) return;
    
    setIsUploading(true);
    
    // Simulate upload and processing
    setTimeout(() => {
      setIsUploading(false);
      setUploadComplete(true);
    }, 2000);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      <AnimatePresence mode="wait">
        {!file ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className={`relative flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-xl transition-all duration-300 ${
                isDragging 
                  ? "border-primary bg-primary/5" 
                  : "border-border hover:border-primary/50 hover:bg-muted/30"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept=".xlsx, .xls, .csv"
                onChange={handleFileInput}
              />
              
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-6">
                <UploadCloud className="h-8 w-8" />
              </div>
              
              <h3 className="text-xl font-semibold mb-2 text-center">
                Kéo thả file vào đây
              </h3>
              <p className="text-sm text-muted-foreground text-center max-w-sm mb-6">
                Hỗ trợ định dạng Excel (.xlsx, .xls) và CSV. Kích thước tối đa 50MB. Hệ thống sẽ tự động phân tích và tạo Dashboard.
              </p>
              
              <Button onClick={() => fileInputRef.current?.click()}>
                Chọn File Từ Máy
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="file-info"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col gap-4"
          >
            <GlassCard className="p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10 text-success">
                  <FileSpreadsheet className="h-6 w-6" />
                </div>
                
                <div className="flex-1 overflow-hidden">
                  <h4 className="font-semibold truncate">{file.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {formatNumber(file.size / 1024)} KB • Excel Data
                  </p>
                </div>
                
                {!isUploading && !uploadComplete && (
                  <Button variant="ghost" size="icon" onClick={() => setFile(null)}>
                    <X className="h-5 w-5" />
                  </Button>
                )}
              </div>

              {isUploading && (
                <div className="mt-6 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Đang xử lý dữ liệu...</span>
                    <span className="font-medium text-primary">Phân tích</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <motion.div 
                      className="bg-primary h-2 rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2, ease: "easeInOut" }}
                    />
                  </div>
                </div>
              )}

              {uploadComplete && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 flex items-center gap-2 text-success bg-success/10 p-3 rounded-lg"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="text-sm font-medium">Xử lý thành công! Đã tạo 5 biểu đồ và 8 KPI.</span>
                </motion.div>
              )}
            </GlassCard>

            <div className="flex justify-end gap-3 mt-2">
              {!uploadComplete ? (
                <>
                  <Button variant="outline" onClick={() => setFile(null)} disabled={isUploading}>
                    Hủy
                  </Button>
                  <Button onClick={handleUpload} disabled={isUploading}>
                    {isUploading ? "Đang xử lý..." : "Bắt đầu phân tích"}
                  </Button>
                </>
              ) : (
                <Button className="w-full sm:w-auto" asChild>
                  <a href="/analytics/dashboard/demo">Xem Dashboard</a>
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
