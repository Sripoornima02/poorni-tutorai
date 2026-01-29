"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { useToast } from "@/hooks/use-toast"
import { CalendarDays, Check, Clock } from 'lucide-react';
import type { Tutor } from '@/lib/types';

interface BookingSectionProps {
    tutor: Tutor;
}

const timeSlots = ["9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"];

export default function BookingSection({ tutor }: BookingSectionProps) {
  const [date, setDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | undefined>();
  const [isConfirming, setIsConfirming] = useState(false);
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setDate(new Date());
    setIsClient(true);
  }, []);

  const handleBookSession = () => {
    if (date && selectedTime) {
      setIsConfirming(true);
    } else {
        toast({
            title: "Incomplete Selection",
            description: "Please select a date and time to book a session.",
            variant: "destructive",
        })
    }
  };

  const handleConfirmBooking = () => {
      setIsConfirming(false);
      toast({
          title: "Session Booked!",
          description: `Your session with ${tutor.name} on ${date?.toLocaleDateString()} at ${selectedTime} is confirmed.`,
          action: <Button variant="ghost" size="sm">OK</Button>
      })
      setSelectedTime(undefined);
  }

  return (
    <>
      <Card className="sticky top-24">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarDays className="h-6 w-6 text-primary" />
            Book a Session
          </CardTitle>
          <CardDescription>
            Starting from <span className="font-bold text-lg text-foreground">${tutor.hourlyRate}/hr</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="font-semibold mb-2 block">Select a Date</Label>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
              disabled={!isClient ? () => true : (day) => day < new Date(new Date().setDate(new Date().getDate() - 1))}
              suppressHydrationWarning
            />
          </div>
          {date && (
            <div>
              <Label className="font-semibold mb-4 block flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Select a Time
              </Label>
              <RadioGroup value={selectedTime} onValueChange={setSelectedTime} className="grid grid-cols-2 gap-2">
                {timeSlots.map(time => (
                  <div key={time}>
                    <RadioGroupItem value={time} id={time} className="sr-only" />
                    <Label
                      htmlFor={time}
                      className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                    >
                      {time}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button className="w-full" size="lg" onClick={handleBookSession} disabled={!date || !selectedTime}>
            Book Session
          </Button>
        </CardFooter>
      </Card>

      <Dialog open={isConfirming} onOpenChange={setIsConfirming}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Your Session</DialogTitle>
            <DialogDescription>
              Please review the details of your tutoring session before confirming.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4" suppressHydrationWarning>
            <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Tutor:</span>
                <span className="font-semibold">{tutor.name}</span>
            </div>
             <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Subject:</span>
                <span className="font-semibold">{tutor.subject}</span>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Date:</span>
                <span className="font-semibold">{date?.toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Time:</span>
                <span className="font-semibold">{selectedTime}</span>
            </div>
             <div className="flex justify-between items-center border-t pt-4 mt-4">
                <span className="text-muted-foreground">Rate:</span>
                <span className="font-bold text-lg">${tutor.hourlyRate}/hr</span>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsConfirming(false)}>Cancel</Button>
            <Button onClick={handleConfirmBooking}>
                <Check className="mr-2 h-4 w-4" />
                Confirm Booking
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
