import Header from '@/components/header';
import ChatInterface from '@/components/chat-interface';

export default function ChatPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 flex justify-center items-center">
        <ChatInterface />
      </main>
    </div>
  );
}
