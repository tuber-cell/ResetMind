import { ReactNode } from 'react';
import Navigation from './Navigation';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pb-16">
        {children}
      </main>
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground mb-2">
            "You're stronger than the urge. You're not just quitting porn — you're choosing your future."
          </p>
          <p className="text-sm text-muted-foreground">
            Reset Mind - A safe, private space for healing and growth
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;