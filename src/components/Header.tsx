import { Wallet } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="bg-primary text-primary-foreground p-2 rounded-lg">
            <Wallet className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Employee Payroll System</h1>
            <p className="text-sm text-muted-foreground">Manage employees and payroll</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
