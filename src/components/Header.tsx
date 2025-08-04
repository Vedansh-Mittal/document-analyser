import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useDarkMode } from "@/hooks/use-dark-mode";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  currentStep?: number;
}

const Header = ({ currentStep = 0 }: HeaderProps) => {
  const { isDark, toggleDarkMode } = useDarkMode();
  const navigate = useNavigate();

  return (
    <header className="w-full border-b border-border bg-background">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left section - Navigation */}
        <nav className="flex items-center space-x-6">
          <Button 
            variant="ghost" 
            className="text-foreground hover:text-primary"
            onClick={() => navigate("/")}
          >
            home
          </Button>
          <Button variant="ghost" className="text-foreground hover:text-primary">
            documentation
          </Button>
          <Button variant="ghost" className="text-foreground hover:text-primary">
            login/signup
          </Button>
        </nav>

        {/* ✨ RIGHT SECTION - PROGRESS + DARK MODE TOGGLE ✨ */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <span className="text-sm text-muted-foreground">Progress:</span>
            <div className="flex items-center space-x-2">
              <div className="w-16 h-2 bg-progress-bg rounded-full overflow-hidden">
                <div 
                  className="h-full bg-progress-fill rounded-full transition-all duration-300" 
                  style={{ width: `${(currentStep / 3) * 100}%` }}
                ></div>
              </div>
              <span className="text-sm text-muted-foreground">{currentStep}/3</span>
            </div>
          </div>
          
          {/* ✨ DARK MODE TOGGLE ✨ */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleDarkMode}
            className="text-foreground hover:text-primary transition-colors"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;