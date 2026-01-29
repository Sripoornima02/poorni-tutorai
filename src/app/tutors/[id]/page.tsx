import { notFound } from 'next/navigation';
import Image from 'next/image';
import Header from '@/components/header';
import StarRating from '@/components/star-rating';
import { tutors } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle, BookOpen, CalendarDays, Star as StarIcon } from 'lucide-react';
import BookingSection from '@/components/booking-section';

export default function TutorProfilePage({ params }: { params: { id: string } }) {
  const tutor = tutors.find((t) => t.id === params.id);

  if (!tutor) {
    notFound();
  }

  const placeholderImage = PlaceHolderImages.find(img => img.id === tutor.imageId);
  const averageRating = tutor.reviews.length > 0
    ? tutor.reviews.reduce((acc, review) => acc + review.rating, 0) / tutor.reviews.length
    : 0;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
                <div className="relative h-64 w-full bg-secondary">
                    {placeholderImage && (
                        <Image
                            src={placeholderImage.imageUrl}
                            alt={tutor.name}
                            fill
                            className="object-cover"
                            data-ai-hint={placeholderImage.imageHint}
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                 <CardContent className="p-6 relative">
                     <Avatar className="h-32 w-32 absolute -top-16 left-6 border-4 border-background shadow-lg">
                        <AvatarImage src={placeholderImage?.imageUrl} alt={tutor.name} />
                        <AvatarFallback>{tutor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="mt-16">
                        <h1 className="text-3xl font-bold font-headline">{tutor.name}</h1>
                        <p className="text-xl text-primary font-semibold">{tutor.subject} Tutor</p>
                        <div className="flex items-center gap-4 mt-2 text-muted-foreground">
                             <div className="flex items-center gap-2">
                                <StarRating rating={averageRating} size={20} />
                                <span className="font-semibold">{averageRating.toFixed(1)} ({tutor.reviews.length} reviews)</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Tabs defaultValue="about" className="mt-8">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="about"><BookOpen className="mr-2 h-4 w-4"/>About</TabsTrigger>
                <TabsTrigger value="details"><CheckCircle className="mr-2 h-4 w-4"/>Details</TabsTrigger>
                <TabsTrigger value="reviews"><StarIcon className="mr-2 h-4 w-4"/>Reviews</TabsTrigger>
              </TabsList>
              <TabsContent value="about" className="mt-4">
                 <Card>
                    <CardHeader>
                        <CardTitle>About {tutor.name.split(' ')[0]}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground whitespace-pre-line">{tutor.bio}</p>
                    </CardContent>
                 </Card>
              </TabsContent>
              <TabsContent value="details" className="mt-4">
                <div className="grid gap-6">
                    <Card>
                        <CardHeader><CardTitle>Qualifications</CardTitle></CardHeader>
                        <CardContent>
                            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                                {tutor.qualifications.map((q, i) => <li key={i}>{q}</li>)}
                            </ul>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader><CardTitle>Experience</CardTitle></CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{tutor.experience}</p>
                        </CardContent>
                    </Card>
                </div>
              </TabsContent>
              <TabsContent value="reviews" className="mt-4">
                 <Card>
                    <CardHeader><CardTitle>Student Feedback</CardTitle></CardHeader>
                    <CardContent className="space-y-6">
                        {tutor.reviews.length > 0 ? tutor.reviews.map(review => (
                            <div key={review.id} className="flex gap-4">
                                <Avatar>
                                    <AvatarFallback>{review.studentName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <div className="flex items-center gap-4">
                                        <p className="font-semibold">{review.studentName}</p>
                                        <p className="text-xs text-muted-foreground" suppressHydrationWarning>{new Date(review.date).toLocaleDateString()}</p>
                                    </div>
                                    <StarRating rating={review.rating} className="my-1" />
                                    <p className="text-muted-foreground text-sm">{review.comment}</p>
                                </div>
                            </div>
                        )) : (
                            <p className="text-muted-foreground text-center py-8">No reviews yet.</p>
                        )}
                    </CardContent>
                 </Card>
              </TabsContent>
            </Tabs>
          </div>
          <div className="lg:col-span-1 space-y-8">
            <BookingSection tutor={tutor} />
          </div>
        </div>
      </main>
    </div>
  );
}
