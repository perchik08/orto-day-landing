import { useState } from 'react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { StaggerGrid, StaggerItem } from '../ui/AnimateIn';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import {
  reviews,
  reviewsSummary,
  YANDEX_LEAVE_REVIEW_URL,
  YANDEX_MAPS_ORG_URL,
} from '../../data/reviews';

const CLIP_LENGTH = 140;

function StarRating({ value, size = 'sm' }) {
  return (
    <div
      className={cn('flex gap-0.5', size === 'lg' && 'gap-1')}
      aria-label={`Оценка ${value} из 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={cn(
            'text-warm',
            size === 'sm' ? 'h-3.5 w-3.5' : 'h-5 w-5',
            i < value ? 'opacity-100' : 'opacity-25',
          )}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function ReviewCard({ review }) {
  const [expanded, setExpanded] = useState(false);
  const needsClip = review.text.length > CLIP_LENGTH;
  const displayText =
    expanded || !needsClip
      ? review.text
      : `${review.text.slice(0, CLIP_LENGTH).trim()}…`;

  return (
    <Card className="flex h-full flex-col !p-5 md:!p-6">
      <div className="flex items-start gap-3">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary"
          aria-hidden
        >
          {getInitials(review.author)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-foreground">{review.author}</p>
            {review.verified && (
              <span
                className="inline-flex items-center gap-0.5 text-secondary"
                title="Отзыв с Яндекс Карт"
              >
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            )}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <StarRating value={review.rating} />
            <span className="text-xs text-muted">{review.date}</span>
          </div>
        </div>
      </div>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
        {displayText}
      </p>

      {needsClip && !expanded && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="mt-2 text-left text-sm font-medium text-muted transition-colors hover:text-primary"
        >
          Читать полностью
        </button>
      )}

      <p className="mt-4 flex items-center gap-1.5 text-xs text-muted">
        <YandexMapsBadge small />
        <span>{reviewsSummary.source}</span>
      </p>
    </Card>
  );
}

function YandexMapsBadge({ small = false }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-md font-bold text-white',
        small ? 'h-4 w-4 text-[9px]' : 'h-6 w-6 text-xs',
      )}
      style={{ background: 'linear-gradient(180deg, #FC3F1D 0%, #F5381A 100%)' }}
      aria-hidden
    >
      Я
    </span>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="bg-background-alt py-16 md:py-24">
      <Container>
        <SectionTitle
          eyebrow="Отзывы пациентов"
          title="Нам доверяют — и мы это ценим"
          description="Реальные отзывы с Яндекс Карт о протезировании, сопровождении и реабилитации в ОртоДэй."
          className="mb-8"
        />

        <div className="mb-10 flex flex-col gap-6 rounded-card border border-border bg-card p-6 shadow-card md:mb-12 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex items-center gap-3">
              <YandexMapsBadge />
              <div>
                <p className="text-sm font-medium text-muted">{reviewsSummary.source}</p>
                <div className="mt-1 flex flex-wrap items-baseline gap-2">
                  <span className="text-3xl font-bold text-foreground">
                    {reviewsSummary.rating}
                  </span>
                  <span className="text-lg text-muted">
                    из {reviewsSummary.maxRating}
                  </span>
                </div>
              </div>
            </div>
            <div className="hidden h-12 w-px bg-border sm:block" />
            <div>
              <StarRating value={5} size="lg" />
              <p className="mt-2 text-sm text-muted">
                На основе {reviewsSummary.count} оценок
              </p>
            </div>
          </div>

          <Button href={YANDEX_LEAVE_REVIEW_URL} variant="secondary" className="shrink-0">
            Оставить отзыв
          </Button>
        </div>

        <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <StaggerItem key={review.id} className="h-full">
              <ReviewCard review={review} />
            </StaggerItem>
          ))}
        </StaggerGrid>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button href={YANDEX_MAPS_ORG_URL} variant="secondary">
            Ещё
          </Button>
          <a
            href={YANDEX_MAPS_ORG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary transition-colors hover:underline"
          >
            Все отзывы на Яндекс Картах →
          </a>
        </div>
      </Container>
    </section>
  );
}
