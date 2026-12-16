import React, { useRef, useState } from 'react';
import { Upload, Camera, X, RefreshCw, AlertCircle } from 'lucide-react';

interface ImageUploaderProps {
  previewUrl: string | null;
  onImageSelected: (base64: string, mimeType: string, previewUrl: string) => void;
  onClearImage: () => void;
  disabled?: boolean;
}

const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15MB (resized in-browser before upload)
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  previewUrl,
  onImageSelected,
  onClearImage,
  disabled = false
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const processFile = (file: File) => {
    setValidationError(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setValidationError('Unsupported file format. Please upload a JPEG, PNG, or WebP image.');
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setValidationError('File is too large. Please select an image under 15 MB.');
      return;
    }

    // Downscale to max 1280px JPEG so the request stays well under Vercel's 4.5MB body limit.
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const MAX_DIM = 1280;
      const scale = Math.min(1, MAX_DIM / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(objectUrl);
        setValidationError('Could not process the selected image.');
        return;
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(objectUrl);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      const base64Data = dataUrl.split(',')[1];
      if (base64Data) {
        onImageSelected(base64Data, 'image/jpeg', dataUrl);
      } else {
        setValidationError('Could not read the selected image file.');
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      setValidationError('Error reading file from your device.');
    };
    img.src = objectUrl;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
        disabled={disabled}
      />

      {validationError && (
        <div
          role="alert"
          className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-600" />
          <span>{validationError}</span>
        </div>
      )}

      {!previewUrl ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => !disabled && fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
              fileInputRef.current?.click();
            }
          }}
          className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-[#1B4332] bg-[#DCE8DF]/60'
              : 'border-[#C7D3CC] bg-white hover:border-[#2D6A4F] hover:bg-[#F3F7F4]'
          } ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
        >
          <div className="w-14 h-14 rounded-2xl bg-[#DCE8DF] text-[#1B4332] mx-auto flex items-center justify-center mb-4">
            <Upload className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold text-[#1E2421] mb-1">
            Upload or capture an everyday object
          </h3>
          <p className="text-sm text-[#526058] max-w-md mx-auto mb-5">
            Drag and drop a clear photo here, or click to browse your device or open your camera.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F8F9F6] border border-[#E2E8E4] text-xs font-medium text-[#526058]">
            <Camera className="w-3.5 h-3.5 text-[#1B4332]" />
            <span>Supports JPEG, PNG, WebP (Max 15 MB)</span>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#E2E8E4] overflow-hidden shadow-xs">
          <div className="relative bg-[#EFF3F0] flex items-center justify-center max-h-[380px] overflow-hidden">
            <img
              src={previewUrl}
              alt="Uploaded object preview"
              className="w-full h-auto max-h-[380px] object-contain"
            />
          </div>
          <div className="p-4 flex flex-wrap items-center justify-between gap-3 bg-white border-t border-[#E2E8E4]">
            <span className="text-xs font-medium text-[#526058]">
              Image ready for analysis (processed ephemerally, never stored permanently)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={disabled}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F8F9F6] text-[#1E2421] border border-[#E2E8E4] hover:bg-[#EFF3F0] disabled:opacity-50 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Replace</span>
              </button>
              <button
                type="button"
                onClick={onClearImage}
                disabled={disabled}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 disabled:opacity-50 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
