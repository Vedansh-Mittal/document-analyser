import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Progress } from "@/components/ui/progress";
import { Brain, FileText, Zap, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileProcessingService } from "@/services/FileProcessingService";

const AnalysisPage = () => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [fileAnalysis, setFileAnalysis] = useState<any>(null);
  const navigate = useNavigate();

  // Load file analysis data
  useEffect(() => {
    const analysisResult = localStorage.getItem('fileAnalysisResult');
    if (analysisResult) {
      setFileAnalysis(JSON.parse(analysisResult));
    }
  }, []);

  const analysisSteps = [
    "Extracting text content",
    "Processing document structure", 
    "Building knowledge index",
    "Training AI model",
    "Finalizing analysis"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsComplete(true);
          setCurrentStep(analysisSteps.length);
          return 100;
        }
        const newProgress = prev + 1.5;
        setCurrentStep(Math.floor((newProgress / 100) * analysisSteps.length));
        return newProgress;
      });
    }, 80);

    return () => clearInterval(timer);
  }, [navigate, analysisSteps.length]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header currentStep={2} />
      
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-2xl mx-auto text-center space-y-8">
          {/* ✨ STATUS ICON - CONDITIONAL ✨ */}
          <div className="flex justify-center">
            <div className="relative">
              {isComplete ? (
                <div className="w-24 h-24 bg-success/10 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-12 w-12 text-success" />
                </div>
              ) : (
                <>
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                    <Brain className="h-12 w-12 text-primary animate-spin" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <Zap className="h-4 w-4 text-white" />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* ✨ TITLE - CONDITIONAL ✨ */}
          <div className="space-y-2">
            {isComplete ? (
              <>
                <h1 className="text-3xl font-bold text-success">✨ Analysis Complete!</h1>
                <p className="text-lg text-muted-foreground">
                  Your document has been successfully analyzed and is ready for intelligent conversations.
                </p>
              </>
            ) : (
              <>
                <h1 className="text-3xl font-bold text-foreground">Analyzing Document</h1>
                <p className="text-lg text-muted-foreground">
                  AI is processing your document to enable intelligent conversations...
                </p>
              </>
            )}
          </div>

          {/* Progress Bar */}
          <div className="space-y-4">
            <Progress value={progress} className="w-full h-3" />
            <p className="text-sm text-muted-foreground">
              {isComplete ? "Analysis complete!" : `${Math.round(progress)}% analyzed`}
            </p>
          </div>

          {/* ✨ CURRENT ANALYSIS STEP - HIDE WHEN COMPLETE ✨ */}
          {!isComplete && (
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                <p className="font-medium text-foreground">
                  {analysisSteps[Math.min(currentStep, analysisSteps.length - 1)]}
                </p>
              </div>
            </div>
          )}

          {/* Analysis Steps */}
          <div className="space-y-3">
            {analysisSteps.map((step, index) => (
              <div key={index} className="flex items-center space-x-3 text-sm">
                {(isComplete || index < currentStep) ? (
                  <span className="text-success">✓</span>
                ) : index === currentStep ? (
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                ) : (
                  <span className="text-muted-foreground">○</span>
                )}
                <span className={isComplete || index <= currentStep ? "text-foreground" : "text-muted-foreground"}>
                  {step}
                </span>
              </div>
            ))}
          </div>

          {/* ✨ DOCUMENT INFO WITH GREEN TICK WHEN COMPLETE ✨ */}
          <div className={`border rounded-lg p-4 ${isComplete ? 'bg-success/10 border-success' : 'bg-accent/50 border-border'}`}>
            <div className="flex items-center justify-center space-x-2 text-sm">
              <FileText className={`h-4 w-4 ${isComplete ? 'text-success' : 'text-muted-foreground'}`} />
              <span className={isComplete ? 'text-success' : 'text-muted-foreground'}>
                {fileAnalysis ? 
                  `${fileAnalysis.fileName} • ${fileAnalysis.pageCount || "?"} pages • ${fileAnalysis.wordCount?.toLocaleString() || "?"} words processed` :
                  "document-sample.pdf • 127 pages • 45,230 words processed"
                }
              </span>
              {isComplete && <span className="text-success">✓</span>}
            </div>
          </div>
        </div>
      </main>

      <Footer variant={isComplete ? "analysis-complete" : "default"} />
    </div>
  );
};

export default AnalysisPage;