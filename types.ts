
export enum MediaType {
  BeforeAfter = 'before-after',
  Carousel = 'carousel',
  Video = 'video',
  Animated = 'animated'
}

export interface Service {
  title: string;
  description: string[];
  mediaType: MediaType;
  mediaData: any;
}
