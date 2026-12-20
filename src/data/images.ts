/**
 * CENTRAL IMAGE & SCROLLYTELLING CHARACTER CONFIGURATION
 * ---------------------------------------------------------------------------
 * Uses Karan Bhuva's personal photographs in `public/images/` and the
 * 8-frame transparent walk sprite in `public/assets/walk-sprite.png`.
 */

export interface PhotoConfig {
  src: string;
  alt: string;
  title: string;
  caption: string;
  objectPosition: string;
  imageScaleClass?: string;
}

export type CharacterMode = 'editorial-placeholder' | 'cutout' | 'poses' | 'png-sequence';

export interface CharacterConfig {
  mode: CharacterMode;
  transparentCutoutSrc: string;
  poses: {
    walk: string;
    stand: string;
    gestureLeft: string;
    gestureRight: string;
    smile: string;
  };
  walkFrames: string[];
}

export const profilePhoto = '/images/portrait.jpg';
export const featuredPortrait = '/images/portrait.jpg';
export const walkSprite = '/assets/walk-sprite.png';
export const galleryPhoto1 = '/images/portrait.jpg';
export const galleryPhoto2 = '/images/traditional.jpg';
export const galleryPhoto3 = '/images/travel-lake.jpg';
export const travelStatuePhoto = '/images/travel-statue.jpg';

export const characterConfig: CharacterConfig = {
  mode: 'editorial-placeholder',
  transparentCutoutSrc: walkSprite,
  poses: {
    walk: walkSprite,
    stand: profilePhoto,
    gestureLeft: profilePhoto,
    gestureRight: galleryPhoto2,
    smile: profilePhoto,
  },
  walkFrames: [],
};

export const images: {
  profilePhoto: PhotoConfig;
  featuredPortrait: PhotoConfig;
  aboutPhoto: PhotoConfig;
  traditionalPhoto: PhotoConfig;
  polaroids: PhotoConfig[];
  gallery: PhotoConfig[];
} = {
  profilePhoto: {
    src: profilePhoto,
    alt: 'Karan Bhuva — Main Portrait',
    title: 'Portrait',
    caption: 'A warm introduction — software developer based in Rajkot.',
    objectPosition: '50% 25%',
  },

  featuredPortrait: {
    src: featuredPortrait,
    alt: 'Karan Bhuva — Editorial Portrait',
    title: 'Editorial Portrait',
    caption: 'Focused, calm, and family-oriented.',
    objectPosition: '50% 25%',
  },

  aboutPhoto: {
    src: galleryPhoto2,
    alt: 'Karan Bhuva in traditional attire',
    title: 'Traditional & Rooted',
    caption: 'Grounded in Gujarati values and warm family traditions.',
    objectPosition: '50% 58%',
  },

  traditionalPhoto: {
    src: galleryPhoto2,
    alt: 'Karan Bhuva in traditional festive kurta',
    title: 'Family Traditions',
    caption: 'Rooted in values, simplicity, and togetherness.',
    objectPosition: '50% 58%',
  },

  polaroids: [
    {
      src: galleryPhoto3,
      alt: 'Karan Bhuva by a scenic lake and hills',
      title: 'Lakeside Calm',
      caption: 'Peaceful weekend getaway',
      objectPosition: '50% 72%',
    },
    {
      src: travelStatuePhoto,
      alt: 'Karan Bhuva at Statue of Unity, Gujarat',
      title: 'Statue of Unity',
      caption: 'Exploring Gujarat',
      objectPosition: '55% 65%',
    },
  ],

  gallery: [
    {
      src: galleryPhoto1,
      alt: 'Karan Bhuva indoor portrait in cream shirt',
      title: 'Main Portrait',
      caption: 'Thoughtful, focused, and approachable.',
      objectPosition: '50% 25%',
    },
    {
      src: galleryPhoto2,
      alt: 'Karan Bhuva in traditional red and gold kurta',
      title: 'Festive & Traditional',
      caption: 'Celebrations grounded in family warmth and culture.',
      objectPosition: '50% 58%',
    },
    {
      src: galleryPhoto3,
      alt: 'Karan Bhuva overlooking a tranquil lake and green hills',
      title: 'Lakeside Serenity',
      caption: 'Finding peace and perspective near nature and hills.',
      objectPosition: '50% 72%',
    },
    {
      src: travelStatuePhoto,
      alt: 'Karan Bhuva at Statue of Unity, Gujarat',
      title: 'Statue of Unity',
      caption: 'Exploring iconic landmarks across Gujarat.',
      objectPosition: '55% 65%',
    },
  ],
};
