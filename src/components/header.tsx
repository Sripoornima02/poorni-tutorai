import Link from 'next/link';
import { GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <GraduationCap className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold text-foreground font-headline">
            EduConnect
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="ghost" suppressHydrationWarning>Log In</Button>
          <Button suppressHydrationWarning>Sign Up</Button>
        </div>
      </div>
    </header>
  );
}
