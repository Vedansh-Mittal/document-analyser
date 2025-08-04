import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FileUpload from "@/components/FileUpload";
import { FileText } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-4xl mx-auto">
          {/* Title Section */}
          <div className="text-center mb-12 space-y-4">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <FileText className="h-8 w-8 text-primary" />
              <h1 className="text-4xl font-bold text-foreground">AI Document Analyzer</h1>
            </div>
            <p className="text-xl text-muted-foreground">
              "Get instant answers from your documents"
            </p>
          </div>

          {/* Upload Component */}
          <FileUpload />
        </div>
      </main>

      <Footer variant="default" />
    </div>
  );
};

export default Index;
