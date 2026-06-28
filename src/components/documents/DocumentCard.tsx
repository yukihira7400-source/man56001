"use client";

import { motion } from "framer-motion";
import { 
  FileText, FileSpreadsheet, FileIcon as FilePdf, 
  MoreVertical, Download, Eye, Trash2
} from "lucide-react";
import { GlassCard } from "@/components/shared/GlassCard";
import { formatNumber, formatDate } from "@/lib/utils";
import type { Document } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface DocumentCardProps {
  document: Document;
  index?: number;
}

export function DocumentCard({ document, index = 0 }: DocumentCardProps) {
  const getIcon = () => {
    switch (document.file_type) {
      case 'pdf': return <FilePdf className="h-8 w-8 text-destructive" />;
      case 'xlsx':
      case 'csv': return <FileSpreadsheet className="h-8 w-8 text-success" />;
      case 'docx': return <FileText className="h-8 w-8 text-info" />;
      default: return <FileText className="h-8 w-8 text-muted-foreground" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <GlassCard hover className="p-4 flex flex-col h-full cursor-pointer group">
        <div className="flex justify-between items-start mb-4">
          <div className="p-3 bg-muted/50 rounded-xl">
            {getIcon()}
          </div>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <h3 className="font-medium text-sm line-clamp-2 mb-1 group-hover:text-primary transition-colors">
          {document.name}
        </h3>
        
        {document.description && (
          <p className="text-xs text-muted-foreground line-clamp-1 mb-3">
            {document.description}
          </p>
        )}

        <div className="mt-auto pt-4 flex flex-col gap-2">
          <div className="flex gap-2">
            {document.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-[10px] font-medium bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span>{formatNumber(document.file_size / 1024)} KB</span>
            <span>{formatDate(document.uploaded_at)}</span>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
