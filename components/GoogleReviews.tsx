const googleReviewsUrl = "https://www.google.com/search?q=Garcia+Professional+Stucco&ludocid=17926115461714614829#lrd=0x6c2364530c4ce917:0xf8c65b092a231a2d,1";

const reviews = [
  {
    author: "Rafael Lopez",
    quote: "Eric did a good job on our stucco repair. He communicated extremely well and took care of us in a timely fashion.  He has also helped some of my neighbors and they were very complementary of his work.",
  },
  {
    author: "Steve Harris",
    quote: "They did an outstanding job removing old stucco and repairing two walls. Eric was extremely attentive and communicated well throughout the process. He explained what steps they were taking to make the repairs.",
  },
  {
    author: "Brad Hudson",
    quote: "Erick amd his crew are  very professional and do great work. Would highly recommend",
  },
];

function Review({ author, quote }: (typeof reviews)[number]) {
  return (
    <figure className="min-w-0 rounded border bg-background p-4">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-semibold">
        {author}
        <span role="img" aria-label="5 out of 5 stars" className="tracking-wider text-[#923e2b] dark:text-[#eaa88d]">★★★★★</span>
      </figcaption>
      <blockquote className="mt-2 break-words leading-relaxed">{quote}</blockquote>
    </figure>
  );
}

export function GoogleReviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12">
      <div className="rounded border bg-card p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="reviews-heading" className="text-3xl font-semibold tracking-tight">Google reviews</h2>
          <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-md border border-input px-4 font-medium hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            See all Google reviews here
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 min-[900px]:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.author}><Review {...review} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
