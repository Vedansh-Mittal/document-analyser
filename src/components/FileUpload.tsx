import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FolderOpen, Upload, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { FileProcessingService } from "@/services/FileProcessingService";

const FileUpload = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [processingStage, setProcessingStage] = useState<string>('');
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const processFile = async (file: File) => {
    const validation = FileProcessingService.validateFile(file);
    if (!validation.isValid) {
      toast({
        title: "Invalid file",
        description: validation.error,
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    setUploadProgress(0);
    setProcessingStage('');

    try {
      const result = await FileProcessingService.processFile(file, (progress) => {
        setUploadProgress(progress.progress);
        setProcessingStage(progress.message);
      });

      // Store the analysis result for use in other components
      localStorage.setItem('fileAnalysisResult', JSON.stringify(result));

      // Navigate to processing page
      navigate("/processing");
    } catch (error) {
      console.error('File processing error:', error);
      toast({
        title: "Processing failed",
        description: error instanceof Error ? error.message : "Failed to process file",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
      setUploadProgress(0);
      setProcessingStage('');
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      processFile(files[0]);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      processFile(files[0]);
    }
  }, []);

  const categories = [
    { id: "insurance", label: "Insurance" },
    { id: "legal", label: "Legal" },
    { id: "hr", label: "HR" },
    { id: "compliance", label: "Compliance" },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      {/* Upload Area */}
      <div
        className={`
          relative border-2 border-dashed rounded-lg p-12 text-center transition-all duration-200
          ${isDragging 
            ? 'border-primary bg-accent' 
            : 'border-upload-border bg-upload-area hover:border-primary hover:bg-accent'
          }
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="space-y-4">
          <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
          
          <div className="space-y-2">
            <p className="text-lg font-medium text-foreground">Drop Document Here</p>
            
            <div className="flex items-center justify-center space-x-2">
              <input
                type="file"
                id="file-upload"
                className="hidden"
                accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.webp"
                onChange={handleFileSelect}
                disabled={isProcessing}
              />
              <label htmlFor="file-upload">
                <Button 
                  variant="outline" 
                  className="cursor-pointer"
                  disabled={isProcessing}
                  asChild
                >
                  <span className="flex items-center space-x-2">
                    <FolderOpen className="h-4 w-4" />
                    <span>[Browse Files]</span>
                  </span>
                </Button>
              </label>
              <span className="text-yellow-500 text-lg">📂</span>
            </div>
          </div>

          {isProcessing && (
            <div className="space-y-2">
              <Progress value={uploadProgress} className="w-full" />
              <p className="text-sm text-muted-foreground text-center">
                {processingStage} {uploadProgress}%
              </p>
            </div>
          )}

          <div className="space-y-1 text-sm text-muted-foreground">
            <p>Supports: PDF, DOC, DOCX, TXT, Images (JPG, PNG, WebP)</p>
            <p>Max: 50MB</p>
          </div>
        </div>
      </div>

      {/* ✨ CATEGORIES SECTION ✨ */}
      <div className="flex items-center justify-center space-x-8 mt-6">
        {categories.map((category) => (
          <div key={category.id} className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-4 h-4 rounded-full bg-success text-success-foreground">
              <Check className="h-2.5 w-2.5" />
            </div>
            <span className="text-sm text-foreground">{category.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FileUpload;