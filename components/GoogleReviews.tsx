const googleListing = "https://www.google.com/maps?cid=17926115461714614829";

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

export function GoogleReviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12">
      <div className="rounded border bg-card p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
          <h2 id="reviews-heading" className="text-3xl font-semibold tracking-tight">Google reviews</h2>
          <a href={googleListing} className="inline-flex min-h-11 items-center underline underline-offset-4">
            Read all reviews on Google Maps
          </a>
        </div>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 min-[900px]:grid-cols-3">
          {reviews.map(({ author, quote }) => (
            <li key={author} className="min-w-0 rounded border bg-background p-4">
              <figure>
                <figcaption className="font-semibold">{author}</figcaption>
                <p role="img" aria-label="5 out of 5 stars" className="mt-1 tracking-wider text-[#923e2b] dark:text-[#eaa88d]">★★★★★</p>
                <blockquote className="mt-3 break-words leading-relaxed">{quote}</blockquote>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
