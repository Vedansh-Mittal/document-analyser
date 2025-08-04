import { FileText, MessageSquare, Settings, Clock, Bookmark, Upload, Download, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FileProcessingService } from "@/services/FileProcessingService";
import jsPDF from 'jspdf';

const ChatSidebar = () => {
  const navigate = useNavigate();
  const [fileAnalysis, setFileAnalysis] = useState<any>(null);

  // Load file analysis data
  useEffect(() => {
    const analysisResult = localStorage.getItem('fileAnalysisResult');
    if (analysisResult) {
      setFileAnalysis(JSON.parse(analysisResult));
    }
  }, []);

  const downloadChatAsPDF = () => {
    try {
      // Get chat messages from localStorage or any chat context
      const chatMessages = JSON.parse(localStorage.getItem('chatMessages') || '[]');
      
      const doc = new jsPDF();
      const pageHeight = doc.internal.pageSize.height;
      let yPosition = 20;
      
      // Add title
      doc.setFontSize(16);
      doc.text('Chat Export', 20, yPosition);
      yPosition += 10;
      
      // Add document info if available
      if (fileAnalysis) {
        doc.setFontSize(12);
        doc.text(`Document: ${fileAnalysis.fileName}`, 20, yPosition);
        yPosition += 7;
        doc.text(`Pages: ${fileAnalysis.pageCount || 'N/A'} | Words: ${fileAnalysis.wordCount?.toLocaleString() || 'N/A'}`, 20, yPosition);
        yPosition += 15;
      }
      
      // Add chat messages
      doc.setFontSize(10);
      chatMessages.forEach((message: any, index: number) => {
        // Check if we need a new page
        if (yPosition > pageHeight - 30) {
          doc.addPage();
          yPosition = 20;
        }
        
        // Add message header
        doc.setFont(undefined, 'bold');
        doc.text(`${message.role === 'user' ? 'User' : 'Assistant'}:`, 20, yPosition);
        yPosition += 7;
        
        // Add message content with word wrapping
        doc.setFont(undefined, 'normal');
        const lines = doc.splitTextToSize(message.content, 170);
        lines.forEach((line: string) => {
          if (yPosition > pageHeight - 20) {
            doc.addPage();
            yPosition = 20;
          }
          doc.text(line, 20, yPosition);
          yPosition += 5;
        });
        
        yPosition += 5; // Space between messages
      });
      
      // If no messages, add a note
      if (chatMessages.length === 0) {
        doc.text('No chat messages found.', 20, yPosition);
      }
      
      // Generate filename with timestamp
      const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
      const filename = `chat-export-${timestamp}.pdf`;
      
      // Download the PDF
      doc.save(filename);
    } catch (error) {
      console.error('Error creating PDF:', error);
      alert('Error creating PDF. Please try again.');
    }
  };

  return (
    <div className="w-80 bg-card border-r border-border p-6 space-y-6">
      {/* ✨ DOCUMENT INFO ✨ */}
      <Card className="p-4">
        <div className="flex items-center space-x-3">
          <FileText className="h-8 w-8 text-primary" />
          <div>
            <h3 className="font-medium text-foreground">
              {fileAnalysis?.fileName || "document-sample.pdf"}
            </h3>
            <p className="text-sm text-muted-foreground">
              {fileAnalysis ? 
                `${fileAnalysis.pageCount || "?"} pages • ${fileAnalysis.wordCount?.toLocaleString() || "?"} words` :
                "127 pages • 45K words"
              }
            </p>
          </div>
        </div>
      </Card>

      {/* ✨ QUICK SUGGESTIONS ✨ */}
      <div className="space-y-3">
        <h3 className="font-medium text-foreground flex items-center space-x-2">
          <MessageSquare className="h-4 w-4" />
          <span>Quick Suggestions</span>
        </h3>
        <div className="space-y-2">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-left h-auto p-3 text-sm"
            onClick={() => {
              window.dispatchEvent(new CustomEvent('setSuggestedInput', { 
                detail: 'Summarize the main points of this document' 
              }));
            }}
          >
            <MessageSquare className="h-3 w-3 mr-2 flex-shrink-0" />
            <span>Summarize Document</span>
          </Button>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-left h-auto p-3 text-sm"
            onClick={() => {
              window.dispatchEvent(new CustomEvent('setSuggestedInput', { 
                detail: 'What are the key findings and insights?' 
              }));
            }}
          >
            <MessageSquare className="h-3 w-3 mr-2 flex-shrink-0" />
            <span>Key Findings</span>
          </Button>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-left h-auto p-3 text-sm"
            onClick={() => {
              window.dispatchEvent(new CustomEvent('setSuggestedInput', { 
                detail: 'What questions should I ask about this document?' 
              }));
            }}
          >
            <MessageSquare className="h-3 w-3 mr-2 flex-shrink-0" />
            <span>Suggest Questions</span>
          </Button>
        </div>
      </div>

      {/* ✨ QUICK ACTIONS ✨ */}
      <div className="space-y-3">
        <h3 className="font-medium text-foreground flex items-center space-x-2">
          <Bookmark className="h-4 w-4" />
          <span>Actions</span>
        </h3>
        <div className="space-y-2">
          <Button 
            variant="outline" 
            className="w-full justify-start"
            onClick={downloadChatAsPDF}
          >
            <Download className="h-4 w-4 mr-2" />
            Extract PDF 
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Download className="h-4 w-4 mr-2" />
            Import Chat
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start"
            onClick={() => navigate("/")}
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            New Document
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatSidebar;