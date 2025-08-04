import Header from "@/components/Header";
import ChatSidebar from "@/components/ChatSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Send, Bot, User, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FileProcessingService } from "@/services/FileProcessingService";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant", 
      content: "Hello! I've successfully analyzed your document. I can now answer questions about its content, summarize sections, or help you find specific information. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [fileAnalysis, setFileAnalysis] = useState<any>(null);
  const navigate = useNavigate();

  // Load file analysis data and clear previous chats
  useEffect(() => {
    const analysisResult = localStorage.getItem('fileAnalysisResult');
    if (analysisResult) {
      setFileAnalysis(JSON.parse(analysisResult));
    }
    
    // Clear previous chat messages when opening chat area
    localStorage.removeItem('chatMessages');
    
    // Reset to initial welcome message
    setMessages([
      {
        id: "1",
        role: "assistant", 
        content: "Hello! I've successfully analyzed your document. I can now answer questions about its content, summarize sections, or help you find specific information. What would you like to know?",
        timestamp: new Date()
      }
    ]);
  }, []);

  // Save messages to localStorage whenever messages change
  useEffect(() => {
    localStorage.setItem('chatMessages', JSON.stringify(messages));
  }, [messages]);

  // Listen for suggested input from sidebar
  useEffect(() => {
    const handleSuggestedInput = (event: CustomEvent<string>) => {
      setInput(event.detail);
    };

    window.addEventListener('setSuggestedInput', handleSuggestedInput as EventListener);
    return () => {
      window.removeEventListener('setSuggestedInput', handleSuggestedInput as EventListener);
    };
  }, []);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `Based on your document, I can help you with that. Here's what I found: [This would be the AI's analysis based on "${input}"]. Would you like me to elaborate on any specific aspect?`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header currentStep={3} />
      
      <main className="flex-1 flex">
        <ChatSidebar />
        
        <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="border-b border-border bg-card px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">Document Analysis Complete</h1>
                <p className="text-sm text-muted-foreground">
                  Ready to answer questions about {fileAnalysis?.fileName || "your document"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <ScrollArea className="flex-1 px-6 py-4">
          <div className="max-w-4xl mx-auto space-y-6">
            {messages.map((message) => (
              <div key={message.id} className="flex items-start space-x-4">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className={message.role === "user" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}>
                    {message.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </AvatarFallback>
                </Avatar>
                <Card className="flex-1 p-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-foreground">
                        {message.role === "user" ? "You" : "AI Assistant"}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {message.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-foreground leading-relaxed">{message.content}</p>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Chat Input */}
        <div className="border-t border-border bg-card px-6 py-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about your document..."
                  className="pr-12"
                />
                <Button
                  size="sm"
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="absolute right-1 top-1 h-8 w-8 p-0"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        </div>
      </main>
    </div>
  );
};

export default ChatPage;