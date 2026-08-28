/**
 * REAL Google reviews, transcribed verbatim from the business's live Google
 * profile on 24 Aug 2026. Only lightly trimmed where the widget truncated a
 * sentence. Never write or embellish review text — paste it from Google.
 *
 * Update `reviewStats` whenever you re-verify the profile.
 */
export const reviewStats = {
  rating: 4.9,
  count: 127,
  verifiedOn: '2026-08-24',
  profileUrl: 'https://www.google.com/search?q=ARM+Premium+Painting+Upper+Marlboro+MD',
} as const;

export type Review = {
  name: string;
  when: string;
  stars: 5;
  body: string;
  service?: string;
  area?: string;
};

export const reviews: Review[] = [
  {
    name: 'Jacquelyn Corbett',
    when: '4 months ago',
    stars: 5,
    service: 'Interior & exterior painting',
    body: 'We are very satisfied with the interior and exterior painting done by Arm Premium Painting, especially with Gerald and Garçon. From the initial quote to the final walk through, they were professional and punctual. The crew meticulously prepped the walls and ensured all furniture was protected. They went above and beyond repairing minor issues without being asked. I highly recommend Arm for their high quality work. A shout to the owner Cris, it was a pleasure doing business with you!!!',
  },
  {
    name: 'James Sharkey',
    when: '4 months ago',
    stars: 5,
    service: 'Interior & exterior painting',
    body: 'ARMS painting has been a pleasure to deal with. Cris the owner has been very responsive from my first contact. Scheduling was prompt. Paint crew lead by Alex were very courteous, always wanting to make sure our needs as homeowners were addressed. Painted 3 interior rooms, 6 exterior doors and exterior window trim and porch railings. Job well done.',
  },
  {
    name: 'Michelle Green',
    when: '2 months ago',
    stars: 5,
    service: 'Drywall repair & painting',
    body: 'Gerardo did a great repairing our drywall and painting it. Blended perfectly with the rest of the ceiling. You’d never know the patch was there.',
  },
  {
    name: 'Deborah Morrow',
    when: '2 months ago',
    stars: 5,
    service: 'Painting',
    body: 'Arm Premium Painting did a beautiful job. I am very happy. The painter Jerrod was very nice along with his associate. Chris, the owner was very nice as well. Very reasonable price as well. I will definitely use Arm Premium Painting again. Thank you!',
  },
  {
    name: 'Chelsea Isaac',
    when: '2 months ago',
    stars: 5,
    service: 'Drywall',
    body: 'I’ve been using this company for the past 4-5 years for various drywall needs. They always deliver in a timely fashion, at a great price, and goes over and beyond. Would highly recommend.',
  },
  {
    name: 'John Giambrone',
    when: '2 months ago',
    stars: 5,
    service: 'Exterior sealing & staining',
    body: 'I had a small job sealing and staining T 111 on the side of the house. Arm accepted the job and completed the job. Excellent job and area was cleaned up. Geraldo did a great job. I would recommend Arm for your projects.',
  },
];
