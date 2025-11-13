import ChatPanel from '@/components/chat-panel';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
        <ChatPanel />
      </main>
      <footer className="text-center p-4 text-xs sm:text-sm text-muted-foreground font-body">
        This is a demo wellness chatbot created by Francisco Manneh.
      </footer>
    </div>
  );
}
