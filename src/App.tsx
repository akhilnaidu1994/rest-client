import "./App.css";
import { ThemeProvider } from "@/contexts/theme-provider";
import { AppProvider } from "@/contexts/app-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { MainLayout } from "@/components/main-layout";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="rest-client-theme">
      <AppProvider>
        <div className="min-h-screen bg-background text-foreground">
          <header className="border-b">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
              <h1 className="text-2xl font-bold">REST Client</h1>
              <ThemeToggle />
            </div>
          </header>
          <MainLayout />
          <Toaster />
        </div>
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;
