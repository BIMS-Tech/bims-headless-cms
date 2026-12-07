'use client';

import { useState } from 'react';

import { testimonials } from '@src/lib/testimonials';

const QuoteMark = () => (
  <svg
    viewBox="0 0 79 66"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-12 w-auto sm:h-[66px]"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M28.5277 0.589195C11.5839 11.4707 2.17083 24.136 0.28855 38.5848C-2.64174 61.0783 17.4737 72.0882 27.666 62.1958C37.8582 52.3035 31.7486 39.7474 24.3684 36.3152C16.9881 32.8828 12.4749 34.0783 13.2621 29.4916C14.0494 24.9052 24.5493 12.1887 33.7738 6.26646C34.3858 5.74604 34.6187 4.73624 34.0294 3.97011C33.6417 3.46634 32.8815 2.47825 31.7486 1.00578C30.7579 -0.281826 29.8089 -0.23363 28.5277 0.589195Z"
      fill="#055094"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M63.5276 0.589195C46.584 11.4707 37.1709 24.136 35.2885 38.5848C32.3584 61.0783 52.4738 72.0882 62.6661 62.1958C72.8584 52.3035 66.7487 39.7474 59.3685 36.3152C51.9883 32.8828 47.4748 34.0783 48.2623 29.4916C49.0495 24.9052 59.5494 12.1887 68.7739 6.26646C69.3859 5.74604 69.6188 4.73624 69.0293 3.97011C68.6419 3.46634 67.8816 2.47825 66.7487 1.00578C65.758 -0.281826 64.809 -0.23363 63.5276 0.589195Z"
      fill="#055094"
    />
  </svg>
);

const StarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

/** One star, filled from the left by `fill` (0–1), so 4.5 renders as a half star. */
const Star = ({ fill }: { fill: number }) => (
  <span className="relative inline-block h-5 w-5">
    <span className="absolute inset-0 text-[#D6E4F0]">
      <StarIcon />
    </span>
    <span
      className="absolute inset-y-0 left-0 overflow-hidden text-[#F9A943]"
      style={{ width: `${fill * 100}%` }}
    >
      <StarIcon />
    </span>
  </span>
);

const Rating = ({ value }: { value: number }) => (
  <div className="flex items-center gap-1" role="img" aria-label={`Rated ${value} out of 5`}>
    {[0, 1, 2, 3, 4].map(i => (
      <Star key={i} fill={Math.min(1, Math.max(0, value - i))} />
    ))}
  </div>
);

const ArrowButton = ({
  direction,
  onClick,
  className,
}: {
  direction: 'prev' | 'next';
  onClick: () => void;
  className: string;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={direction === 'prev' ? 'Previous testimonial' : 'Next testimonial'}
    className={`h-12 w-12 shrink-0 items-center justify-center rounded-md bg-white shadow-control transition-colors hover:bg-[#F7FAFC] sm:h-[69px] sm:w-[69px] ${className}`}
  >
    <svg width="26" height="19" viewBox="0 0 26 19" fill="none" xmlns="http://www.w3.org/2000/svg">
      {direction === 'prev' ? (
        <>
          <path d="M1 9.5H25" stroke="#055094" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 1L1 9.5L9 18" stroke="#055094" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <path d="M25 9.5H1" stroke="#055094" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17 1L25 9.5L17 18" stroke="#055094" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  </button>
);

export const TestimonialCarousel = () => {
  const [active, setActive] = useState(0);
  const count = testimonials.length;
  const hasMany = count > 1;
  const go = (step: number) => setActive(i => (i + step + count) % count);

  return (
    <div
      className="flex w-full flex-col items-center gap-10"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
    >
      <div className="flex w-full items-center gap-6 lg:gap-12">
        {hasMany && <ArrowButton direction="prev" onClick={() => go(-1)} className="hidden sm:flex" />}

        {/* Every slide sits in the same grid cell, so the box is as tall as the tallest one
            and switching slides doesn't shift the arrows or the page below. */}
        <div className="grid flex-1" aria-live="polite">
          {testimonials.map((t, i) => {
            const isActive = i === active;
            return (
              <figure
                key={t.name}
                aria-hidden={!isActive}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                className={`col-start-1 row-start-1 flex flex-col items-center gap-8 transition-[opacity,visibility] duration-300 ${
                  isActive ? 'visible opacity-100' : 'invisible opacity-0'
                }`}
              >
                <QuoteMark />
                <Rating value={t.rating} />
                <blockquote className="font-inter text-lg leading-[28px] text-black text-center sm:text-xl sm:leading-[30px]">
                  {t.quote}
                </blockquote>
                <figcaption className="flex flex-col items-center gap-3">
                  <div
                    className="flex h-[81px] w-[81px] items-center justify-center rounded-full bg-primary font-montserrat text-2xl font-semibold text-white shadow-control"
                    aria-hidden="true"
                  >
                    {t.initials}
                  </div>
                  <div className="flex flex-col items-center gap-0.5 text-center">
                    <p className="font-inter text-xl font-bold text-black">{t.name}</p>
                    {t.position && (
                      <p className="font-inter text-base leading-[22px] text-black">{t.position}</p>
                    )}
                    {t.company && (
                      <p className="font-inter text-base leading-[22px] text-black">{t.company}</p>
                    )}
                  </div>
                  <p className="rounded-full bg-white px-3 py-1 font-inter text-sm text-primary shadow-control">
                    {t.service} · {t.industry}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {hasMany && <ArrowButton direction="next" onClick={() => go(1)} className="hidden sm:flex" />}
      </div>

      {hasMany && (
        <div className="flex items-center gap-6">
          <ArrowButton direction="prev" onClick={() => go(-1)} className="flex sm:hidden" />
          <div className="flex items-center gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show testimonial ${i + 1} of ${count}`}
                aria-current={i === active}
                className={`h-2.5 rounded-full transition-all ${
                  i === active ? 'w-6 bg-primary' : 'w-2.5 bg-primary/25 hover:bg-primary/40'
                }`}
              />
            ))}
          </div>
          <ArrowButton direction="next" onClick={() => go(1)} className="flex sm:hidden" />
        </div>
      )}
    </div>
  );
};
