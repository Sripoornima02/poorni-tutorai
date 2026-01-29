import Header from '@/components/header';
import TutorDirectory from '@/components/tutor-directory';
import { tutors } from '@/lib/data';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <section className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary-foreground font-headline mb-4">
            Find Your Perfect Tutor
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Connect with qualified educators in any subject. Start your learning journey with EduConnect today.
          </p>
        </section>
        <TutorDirectory tutors={tutors} />
      </main>
      <footer className="bg-secondary/50 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm" suppressHydrationWarning>
          &copy; {new Date().getFullYear()} EduConnect. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
