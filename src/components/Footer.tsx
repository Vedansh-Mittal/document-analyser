import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface FooterProps {
  variant?: "default" | "processing" | "analysis-complete" | "chat";
}

const Footer = ({ variant = "default" }: FooterProps) => {
  const navigate = useNavigate();

  const handleCancelUpload = () => {
    navigate("/");
  };

  const handleStartChatting = () => {
    navigate("/chat");
  };

  return (
    <footer className="w-full border-t border-border bg-background">
      <div className="flex items-center justify-between px-6 py-4">
        {/* ✨ CONDITIONAL CONTENT BASED ON VARIANT ✨ */}
        {variant === "processing" && (
          <>
            <div className="flex items-center space-x-2 text-foreground">
              <span>🔄 Processing... Please wait</span>
            </div>
            <Button 
              variant="outline" 
              onClick={handleCancelUpload}
              className="hover:bg-destructive hover:text-destructive-foreground"
            >
              [Cancel Upload]
            </Button>
          </>
        )}

        {variant === "analysis-complete" && (
          <>
            <div className="flex items-center space-x-2 text-success">
              <span>✨ Analysis complete!</span>
            </div>
            <Button 
              onClick={handleStartChatting}
              className="bg-success hover:bg-success/90 text-success-foreground"
            >
              [Start Chatting] ➡️
            </Button>
          </>
        )}

        {variant === "default" && (
          <>
            <div></div>
            <div className="text-sm text-muted-foreground">
              FOOTER <span className="ml-2">(info about us)</span>
            </div>
          </>
        )}

        {variant === "chat" && (
          <>
            <div></div>
            <div className="text-sm text-muted-foreground">
              FOOTER <span className="ml-2">(info about us)</span>
            </div>
          </>
        )}
      </div>
    </footer>
  );
};

export default Footer;