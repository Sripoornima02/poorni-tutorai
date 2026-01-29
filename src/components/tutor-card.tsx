import Link from 'next/link';
import Image from 'next/image';
import type { Tutor } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import StarRating from '@/components/star-rating';
import { Book, GraduationCap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface TutorCardProps {
  tutor: Tutor;
}

export default function TutorCard({ tutor }: TutorCardProps) {
  const placeholderImage = PlaceHolderImages.find(img => img.id === tutor.imageId);

  const averageRating = tutor.reviews.length > 0
    ? tutor.reviews.reduce((acc, review) => acc + review.rating, 0) / tutor.reviews.length
    : 0;
  
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/tutors/${tutor.id}`} className="block relative">
          {placeholderImage && (
             <Image
                src={placeholderImage.imageUrl}
                alt={tutor.name}
                width={400}
                height={400}
                className="w-full h-48 object-cover"
                data-ai-hint={placeholderImage.imageHint}
              />
          )}
           <Avatar className="h-20 w-20 absolute -bottom-10 left-1/2 -translate-x-1/2 border-4 border-card">
              <AvatarImage src={placeholderImage?.imageUrl} alt={tutor.name} />
              <AvatarFallback>{tutor.name.charAt(0)}</AvatarFallback>
            </Avatar>
        </Link>
      </CardHeader>
      <CardContent className="flex-grow pt-12 text-center">
        <h3 className="text-xl font-bold font-headline">{tutor.name}</h3>
        <p className="text-primary font-semibold mb-2">{tutor.subject}</p>
        <div className="flex justify-center items-center gap-2 text-sm text-muted-foreground mb-4">
          <StarRating rating={averageRating} />
          <span>({tutor.reviews.length} review{tutor.reviews.length !== 1 ? 's' : ''})</span>
        </div>
        <p className="text-lg font-bold text-foreground">
          ${tutor.hourlyRate}<span className="text-sm font-normal text-muted-foreground">/hr</span>
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full">
          <Link href={`/tutors/${tutor.id}`}>View Profile</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
