import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Progress } from "@/components/ui/progress";
import { FileText, Upload, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileProcessingService } from "@/services/FileProcessingService";

const ProcessingPage = () => {
  const [progress, setProgress] = useState(0);
  const [fileAnalysis, setFileAnalysis] = useState<any>(null);
  const [currentStage, setCurrentStage] = useState("Uploading document...");
  const navigate = useNavigate();

  useEffect(() => {
    // Load file analysis result from localStorage
    const analysisResult = localStorage.getItem('fileAnalysisResult');
    if (analysisResult) {
      setFileAnalysis(JSON.parse(analysisResult));
    }

    const stages = [
      "Uploading document...",
      "Processing with OCR...",
      "Extracting text content...",
      "Analyzing document structure...",
      "Processing complete!"
    ];

    let stageIndex = 0;
    const timer = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 2;
        
        // Update stage based on progress
        const stageProgress = Math.floor(newProgress / 20);
        if (stageProgress < stages.length && stageProgress !== stageIndex) {
          setCurrentStage(stages[stageProgress]);
          stageIndex = stageProgress;
        }
        
        if (newProgress >= 100) {
          clearInterval(timer);
          setCurrentStage("Processing complete!");
          setTimeout(() => navigate("/analysis"), 1000);
          return 100;
        }
        return newProgress;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header currentStep={1} />
      
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-2xl mx-auto text-center space-y-8">
          {/* Status Icon */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                {progress === 100 ? (
                  <CheckCircle className="h-12 w-12 text-green-500" />
                ) : (
                  <Upload className="h-12 w-12 text-primary animate-pulse" />
                )}
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">
              {progress === 100 ? "Processing Complete!" : "Processing Document"}
            </h1>
            <p className="text-lg text-muted-foreground">
              {currentStage}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-4">
            <Progress value={progress} className="w-full h-3" />
            <p className="text-sm text-muted-foreground">{progress}% complete</p>
          </div>

          {/* Document Info */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center space-x-3">
              <FileText className="h-6 w-6 text-primary" />
              <div className="text-left">
                <p className="font-medium text-foreground">
                  {fileAnalysis?.fileName || "document-sample.pdf"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {fileAnalysis ? 
                    `${FileProcessingService.formatFileSize(fileAnalysis.fileSize)} • ${fileAnalysis.mimeType.split('/')[1].toUpperCase()} Document` :
                    "2.4 MB • PDF Document"
                  }
                </p>
              </div>
            </div>
            
            {fileAnalysis && progress > 60 && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Words:</span>
                    <span className="ml-2 font-medium text-foreground">
                      {fileAnalysis.wordCount.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Characters:</span>
                    <span className="ml-2 font-medium text-foreground">
                      {fileAnalysis.characterCount.toLocaleString()}
                    </span>
                  </div>
                  {fileAnalysis.pageCount && (
                    <div>
                      <span className="text-muted-foreground">Pages:</span>
                      <span className="ml-2 font-medium text-foreground">
                        {fileAnalysis.pageCount}
                      </span>
                    </div>
                  )}
                  <div>
                    <span className="text-muted-foreground">Processing:</span>
                    <span className="ml-2 font-medium text-foreground">
                      {FileProcessingService.formatProcessingTime(fileAnalysis.processingTime)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Status Messages */}
          <div className="space-y-2 text-sm text-muted-foreground">
            <p className={progress > 20 ? "text-green-600" : ""}>
              {progress > 20 ? "✓" : "⏳"} File validation and upload
            </p>
            <p className={progress > 40 ? "text-green-600" : progress > 20 ? "" : "opacity-50"}>
              {progress > 40 ? "✓" : progress > 20 ? "📤" : "⏳"} OCR text extraction
            </p>
            <p className={progress > 60 ? "text-green-600" : progress > 40 ? "" : "opacity-50"}>
              {progress > 60 ? "✓" : progress > 40 ? "🔍" : "⏳"} Document analysis
            </p>
            <p className={progress > 80 ? "text-green-600" : progress > 60 ? "" : "opacity-50"}>
              {progress > 80 ? "✓" : progress > 60 ? "⚙️" : "⏳"} Preparing results
            </p>
          </div>
        </div>
      </main>

      <Footer variant="processing" />
    </div>
  );
};

export default ProcessingPage;