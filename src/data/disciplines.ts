export const disciplines = [
    { slug: 'photography', title: 'Photography', blurb: 'Still images.' },
    { slug: 'videography', title: 'Videography', blurb: 'Moving images.' },
    { slug: 'music', title: 'Music', blurb: 'Original tracks, mixes, and sets.' },
    { slug: 'illustration', title: 'Illustration', blurb: 'Sketches and paintings.' },
    { slug: 'sculpture', title: 'Sculpture', blurb: 'Three-dimensional work.' },
    { slug: 'software', title: 'Software', blurb: 'Code and tools.' },
    { slug: 'mathematics', title: 'Mathematics', blurb: 'Notes and proofs.' },
    { slug: 'literature', title: 'Literature', blurb: 'Essays and poems.' },
] as const;

export type Tag = (typeof disciplines)[number]['slug'];
export const tagSlugs = disciplines.map((d) => d.slug) as [Tag, ...Tag[]];
export const tagTitle = (slug: string) =>
    disciplines.find((d) => d.slug === slug)?.title ?? slug;