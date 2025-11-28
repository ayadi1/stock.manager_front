"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { fileApi } from "@/features/files/services/file.api";
import type { FileByIdResponseDto } from "@/features/files/types/file.types";
import { cn } from "@/lib/utils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Download,
  DownloadIcon,
  Eye,
  File,
  Image as ImageIcon,
  Upload,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

type Props = {
  fileId?: string | null;
  onFileChange: (fileId: string | null) => void;
  acceptedFileTypes?: string[];
  maxFileSize?: number;
  multiple?: boolean;
  className?: string;
};

export default function FileDropzone({
  fileId,
  onFileChange,
  acceptedFileTypes = [],
  maxFileSize = 10 * 1024 * 1024, // 10MB default
  multiple = false,
  className,
}: Props) {
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const queryClient = useQueryClient();
  const t = useTranslations("fileDropzone");

  // Get file metadata if fileId exists
  const {
    data: fileMetadata,
    isLoading: loadingMetadata,
    isError: errorMetadata,
  } = useQuery({
    queryKey: ["file-metadata", fileId],
    queryFn: async (): Promise<FileByIdResponseDto | null> => {
      if (!fileId) return null;
      const response = await fileApi.getFileById(fileId);

      return response.data ?? null;
    },
    enabled: !!fileId,
    staleTime: 5 * 60 * 1000,
  });

  // Download file data for preview
  const { data: fileBlob, error: errorBlob } = useQuery({
    queryKey: ["file-blob", fileId],
    queryFn: async () => {
      if (!fileId) return null;
      return fileApi.downloadFile(fileId);
    },
    enabled: !!fileId && !!fileMetadata,
    staleTime: 10 * 60 * 1000,
  });

  // Upload mutation
  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const response = await fileApi.uploadFile(file);
      return response.data;
    },
    onSuccess: (data) => {
      if (data) {
        onFileChange(data.id);
        void queryClient.invalidateQueries({
          queryKey: ["file-metadata", data.id],
        });
        void queryClient.invalidateQueries({
          queryKey: ["file-blob", data.id],
        });
      }
    },
    onError: (error) => {
      console.error("Upload failed:", error);
    },
    onSettled: () => {
      setUploading(false);
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (fileId: string) => {
      await fileApi.deleteFile(fileId);
    },
    onSuccess: () => {
      onFileChange(null);
      setPreviewUrl(null);
      setShowPreview(false);
      queryClient.removeQueries({ queryKey: ["file-metadata", fileId] });
      queryClient.removeQueries({ queryKey: ["file-blob", fileId] });
    },
    onError: (error) => {
      console.error("Delete failed:", error);
    },
  });

  // Handle file drop
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0]; // Take first file if multiple not allowed
      if (file) {
        setUploading(true);
        uploadMutation.mutate(file);
      }
    },
    [uploadMutation],
  );

  // Configure dropzone
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept:
      acceptedFileTypes.length > 0
        ? acceptedFileTypes.reduce(
            (acc, type) => {
              acc[type] = [];
              return acc;
            },
            {} as Record<string, string[]>,
          )
        : undefined,
    maxSize: maxFileSize,
    multiple,
    disabled: uploading || loadingMetadata,
  });

  // Handle file download
  const handleDownload = useCallback(async () => {
    if (!fileId || !fileMetadata) return;

    try {
      const blob = fileBlob ?? (await fileApi.downloadFile(fileId));
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileMetadata.name || `file-${fileId}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  }, [fileId, fileMetadata, fileBlob]);

  // Handle file preview
  const handlePreview = useCallback(async () => {
    if (!fileId || !fileMetadata) return;
    console.log("handlePreview");

    try {
      const blob = fileBlob ?? (await fileApi.downloadFile(fileId));
      const url = URL.createObjectURL(blob);
      setPreviewUrl(url);
      setShowPreview(true);
    } catch (error) {
      console.error("Preview failed:", error);
    }
  }, [fileId, fileMetadata, fileBlob]);

  // Handle file removal
  const handleRemove = useCallback(() => {
    if (!fileId) return;
    deleteMutation.mutate(fileId);
  }, [fileId, deleteMutation]);

  // Handle retry for loading metadata or blob
  const handleRetry = useCallback(() => {
    if (fileId) {
      void queryClient.invalidateQueries({
        queryKey: ["file-metadata", fileId],
      });
      void queryClient.invalidateQueries({
        queryKey: ["file-blob", fileId],
      });
    }
  }, [fileId, queryClient]);

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // Check if file is image
  const isImage = (contentType: string) => contentType.startsWith("image/");

  return (
    <div className={cn("w-full", className)}>
      {/* File upload area */}
      {!fileId && (
        <div
          {...getRootProps()}
          className={cn(
            "cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors",
            isDragActive
              ? "border-primary bg-primary/5"
              : "border-gray-300 hover:border-gray-400",
            uploading && "cursor-not-allowed opacity-50",
          )}
        >
          <input {...getInputProps()} />
          <Upload className="mx-auto mb-4 h-12 w-12 text-gray-400" />

          {uploading ? (
            <div>
              <p className="text-lg font-medium">Uploading...</p>
              <p className="text-sm text-gray-500">Please wait</p>
            </div>
          ) : isDragActive ? (
            <div>
              <p className="text-lg font-medium">Drop the file here</p>
              <p className="text-sm text-gray-500">Release to upload</p>
            </div>
          ) : (
            <div>
              <p className="text-lg font-medium">Drag & drop a file here</p>
              <p className="text-sm text-gray-500">or click to select a file</p>
              {maxFileSize && (
                <p className="mt-2 text-xs text-gray-400">
                  Max file size: {formatFileSize(maxFileSize)}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* File display */}
      {fileId && fileMetadata && (
        <div className="flex items-center justify-between overflow-hidden">
          <div className="flex items-center space-x-3">
            {isImage(fileMetadata.contentType) ? (
              <ImageIcon className="h-8 w-8 text-blue-500" />
            ) : (
              <File className="h-8 w-8 text-gray-500" />
            )}
            <div>
              <p className="max-w-xs truncate overflow-hidden font-medium">
                {fileMetadata.name}
              </p>
              <p className="text-sm text-gray-500">
                {formatFileSize(fileMetadata.size)} • {fileMetadata.contentType}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {isImage(fileMetadata.contentType) && (
              <Button
                variant="outline"
                size="sm"
                onClick={handlePreview}
                disabled={!fileBlob}
                type="button"
              >
                <Eye className="h-4 w-4" />
              </Button>
            )}

            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              disabled={!fileBlob}
              type="button"
            >
              <Download className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={handleRemove}
              disabled={deleteMutation.isPending}
              type="button"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Loading state */}
      {loadingMetadata && fileId && (
        <Card>
          <CardContent className="p-4">
            <div className="flex animate-pulse items-center space-x-3">
              <div className="h-8 w-8 rounded bg-gray-200"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 w-3/4 rounded bg-gray-200"></div>
                <div className="h-3 w-1/2 rounded bg-gray-200"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Preview Modal */}
      {showPreview && previewUrl && (
        <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black">
          <div className="max-h-4xl max-w-4xl overflow-auto rounded-lg bg-white p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-medium">Preview</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setShowPreview(false);
                  if (previewUrl) {
                    URL.revokeObjectURL(previewUrl);
                    setPreviewUrl(null);
                  }
                }}
                type="button"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <Image
              src={previewUrl}
              alt="Preview"
              className="max-h-96 max-w-full object-contain"
              width={800}
              height={600}
            />
          </div>
        </div>
      )}

      {/* Error state */}
      {(errorMetadata || errorBlob) && (
        <Card className="mt-4 border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex flex-col items-start gap-1.5 space-x-3">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100">
                    <X className="h-4 w-4 text-red-600" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-medium text-red-800">
                    {t("errorLoadingFile")}
                  </h4>
                  <p className="mt-1 text-sm text-red-600">
                    {t("errorLoadingFileDescription")}
                  </p>
                </div>
              </div>
              <div className="flex-shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onFileChange("")}
                  type="button"
                  className="border-red-300 text-red-700 hover:border-red-400 hover:bg-red-100"
                >
                  <X className="mr-1 h-4 w-4" />
                  Remove
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRetry}
                  type="button"
                  className="ml-2 border-red-300 text-red-700 hover:border-red-400 hover:bg-red-100"
                >
                  <DownloadIcon className="mr-1 h-4 w-4" />
                  Retry
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
