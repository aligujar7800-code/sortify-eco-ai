import { useState, useRef, ChangeEvent } from "react";
import { Upload, Camera, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface ImageUploadProps {
  onImageSelect: (imageData: string) => void;
  isLoading?: boolean;
}

export const ImageUpload = ({ onImageSelect, isLoading }: ImageUploadProps) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file",
        description: "Please upload an image file",
        variant: "destructive",
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload an image smaller than 10MB",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setPreview(result);
      onImageSelect(result);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleClear = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section id="upload" className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-3">Upload Your Item</h2>
          <p className="text-muted-foreground">
            Take a photo or upload an image to classify your waste
          </p>
        </div>

        <div
          className={`
            relative border-2 border-dashed rounded-2xl p-8 transition-all
            ${isDragging ? 'border-primary bg-primary/5 scale-[1.02]' : 'border-border'}
            ${preview ? 'bg-card' : 'bg-muted/30'}
          `}
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
        >
          {preview ? (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden shadow-card">
                <img 
                  src={preview} 
                  alt="Upload preview" 
                  className="w-full h-auto max-h-96 object-contain bg-background"
                />
                <button
                  onClick={handleClear}
                  className="absolute top-3 right-3 p-2 rounded-full bg-destructive text-destructive-foreground hover:opacity-90 transition-opacity shadow-lg"
                  disabled={isLoading}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-6 rounded-full bg-primary/10">
                  <Upload className="w-12 h-12 text-primary" />
                </div>
              </div>
              
              <div>
                <p className="text-lg font-medium mb-2">
                  Drag and drop your image here
                </p>
                <p className="text-sm text-muted-foreground">
                  or click below to browse
                </p>
              </div>

              <div className="flex gap-3 justify-center pt-4">
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  className="gap-2"
                  disabled={isLoading}
                >
                  <Camera className="w-4 h-4" />
                  Choose Image
                </Button>
              </div>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
          />
        </div>

        <p className="text-xs text-muted-foreground text-center mt-4">
          Supported formats: JPG, PNG, WebP (max 10MB)
        </p>
      </div>
    </section>
  );
};
