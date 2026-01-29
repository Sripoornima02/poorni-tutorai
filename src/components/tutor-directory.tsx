"use client";

import { useState, useMemo } from 'react';
import type { Tutor } from '@/lib/types';
import TutorCard from '@/components/tutor-card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';

interface TutorDirectoryProps {
  tutors: Tutor[];
}

export default function TutorDirectory({ tutors }: TutorDirectoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');

  const uniqueSubjects = useMemo(() => {
    const subjects = new Set(tutors.map((tutor) => tutor.subject));
    return ['all', ...Array.from(subjects)];
  }, [tutors]);

  const uniqueAvailabilities = useMemo(() => {
    const availabilities = new Set(tutors.flatMap((tutor) => tutor.availability));
    return ['all', ...Array.from(availabilities)];
  }, [tutors]);
  
  const filteredTutors = useMemo(() => {
    return tutors.filter((tutor) => {
      const matchesSearch = tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            tutor.subject.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSubject = subjectFilter === 'all' || tutor.subject === subjectFilter;
      const matchesAvailability = availabilityFilter === 'all' || tutor.availability.includes(availabilityFilter);
      return matchesSearch && matchesSubject && matchesAvailability;
    });
  }, [tutors, searchTerm, subjectFilter, availabilityFilter]);

  return (
    <section>
      <div className="mb-8 p-4 bg-card rounded-lg border shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1 relative">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by name or subject..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              suppressHydrationWarning
            />
          </div>
          <Select value={subjectFilter} onValueChange={setSubjectFilter}>
            <SelectTrigger className="w-full" suppressHydrationWarning>
              <SelectValue placeholder="Filter by subject" />
            </SelectTrigger>
            <SelectContent>
              {uniqueSubjects.map((subject) => (
                <SelectItem key={subject} value={subject}>
                  {subject === 'all' ? 'All Subjects' : subject}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
            <SelectTrigger className="w-full" suppressHydrationWarning>
              <SelectValue placeholder="Filter by availability" />
            </SelectTrigger>
            <SelectContent>
              {uniqueAvailabilities.map((availability) => (
                <SelectItem key={availability} value={availability}>
                  {availability === 'all' ? 'All Availabilities' : availability}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredTutors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTutors.map((tutor) => (
            <TutorCard key={tutor.id} tutor={tutor} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-lg text-muted-foreground">No tutors found matching your criteria.</p>
        </div>
      )}
    </section>
  );
}
