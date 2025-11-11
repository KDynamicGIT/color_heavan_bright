
import { Service, MediaType } from './types';

export const SERVICES: Service[] = [
  {
    title: 'Photo Editing',
    description: ['Make your photos look flawless and professional.', 'Retouch & color grade', 'Remove distractions'],
    mediaType: MediaType.BeforeAfter,
    mediaData: {
      before: 'https://picsum.photos/id/1025/600/400?grayscale',
      after: 'https://picsum.photos/id/1025/600/400'
    }
  },
  {
    title: 'Instagram Post Design',
    description: ['Create stylish, engaging posts that grow your profile.', 'Static & carousel posts', 'Stories & highlight covers'],
    mediaType: MediaType.Carousel,
    mediaData: {
      images: [
        'https://picsum.photos/seed/insta1/600/400',
        'https://picsum.photos/seed/insta2/600/400',
        'https://picsum.photos/seed/insta3/600/400'
      ]
    }
  },
  {
    title: 'Couple Logo Design',
    description: ['Your own signature monogram for events and branding.', '2–3 unique concepts', 'Minimal / Royal / Modern'],
    mediaType: MediaType.Carousel,
    mediaData: {
      images: [
        'https://picsum.photos/seed/logo1/600/400',
        'https://picsum.photos/seed/logo2/600/400',
      ]
    }
  },
  {
    title: 'Video Editing',
    description: ['Cinematic videos that capture emotions & stories.', 'Wedding & Engagement teasers, reels, highlights', 'Color grading & transitions'],
    mediaType: MediaType.Video,
    mediaData: {
      youtubeId: 'O5TVO_QgHiA'
    }
  },
  {
    title: 'E-Invites',
    description: ['Modern, customized invites for every occasion.', 'Static or animated', 'Theme-based design'],
    mediaType: MediaType.Animated,
    mediaData: {
      // Using a placeholder image for where a video would be
      placeholder: 'https://picsum.photos/seed/einvite/600/400'
    }
  }
];
