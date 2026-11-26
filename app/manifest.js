export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: 'Viaggio — Trip Planner',
    short_name: 'Viaggio',
    description: 'Plan, map and carry your itinerary offline.',
    start_url: './',
    scope: './',
    display: 'standalone',
    background_color: '#15100c',
    theme_color: '#15100c',
    icons: [
      {
        src: './icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: './icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
