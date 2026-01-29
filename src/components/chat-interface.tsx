'use client';

import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { tutorChat, TutorChatInput } from '@/ai/flows/tutor-chat-flow';

import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage, ChatMessageProps } from './chat-message';
import { Send, CornerDownLeft, BrainCircuit } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

const formSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty'),
});

type FormValues = z.infer<typeof formSchema>;

export default function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessageProps[]>([]);
  const [subject, setSubject] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: '',
    },
  });

  // Initial message from bot
  useEffect(() => {
    async function getInitialMessage() {
      setIsLoading(true);
      try {
        const result = await tutorChat({ subject: null, messages: [] });
        setMessages([{ role: 'model', content: result.response }]);
        setSubject(result.subject);
      } catch (error) {
        console.error('Error getting initial message:', error);
        setMessages([{ role: 'model', content: 'Sorry, I am having trouble connecting. Please try again later.' }]);
      } finally {
        setIsLoading(false);
      }
    }
    getInitialMessage();
  }, []);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const onSubmit = async (data: FormValues) => {
    const userMessage: ChatMessageProps = { role: 'user', content: data.message };
    const currentMessages = [...messages, userMessage];
    setMessages(currentMessages);
    form.reset();
    setIsLoading(true);

    try {
        const input: TutorChatInput = {
            subject,
            messages: currentMessages.map(m => ({role: m.role, content: m.content}))
        };
        const result = await tutorChat(input);
        setMessages(prev => [...prev, { role: 'model', content: result.response }]);
        setSubject(result.subject);
    } catch(e) {
        console.error("Chatbot error", e);
        setMessages(prev => [...prev, { role: 'model', content: 'An error occurred. Please try again.' }]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto h-[75vh] flex flex-col">
      <CardHeader className="border-b">
        <div className="flex items-center gap-3">
          <BrainCircuit className="h-6 w-6 text-primary" />
          <div>
            <CardTitle>Tutor Chatbot</CardTitle>
            <CardDescription>
                {subject ? `Chatting about: ${subject}` : 'Waiting for subject...'}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
          <div className="space-y-6">
            {messages.map((msg, index) => (
              <ChatMessage key={index} role={msg.role} content={msg.content} />
            ))}
            {isLoading && (
              <div className="flex items-start gap-4">
                  <Skeleton className="h-8 w-8 rounded-full" />
                  <Skeleton className="w-[200px] h-12 rounded-lg" />
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex w-full items-center gap-2">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input 
                      placeholder="Ask a question..."
                      {...field}
                      autoComplete="off"
                      disabled={isLoading && messages.length > 0}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button type="submit" size="icon" disabled={isLoading}>
              <Send className="h-4 w-4" />
            </Button>
            <p className="text-xs text-muted-foreground hidden md:block">
                <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                <CornerDownLeft size={12} /> Enter
                </kbd>
            </p>
          </form>
        </Form>
      </CardFooter>
    </Card>
  );
}
