"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, Loader2, Star } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { submitReviewAction, type ActionState } from "@/lib/actions/public";
import { cx } from "@/lib/utils";

interface Review {
  id: string;
  name: string;
  locality: string;
  rating: number;
  comment: string;
}

export function ReviewsSection({ reviews }: { reviews: Review[] }) {
  const { t } = useLocale();
  const [state, action, pending] = useActionState<ActionState, FormData>(submitReviewAction, { ok: false });
  const [rating, setRating] = useState(5);
  const error = state.error ? t.reviews.error : null;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        {reviews.length === 0 ? (
          <div className="card p-8 text-center text-slate-600">
            <Star size={28} className="mx-auto text-saffron-400" />
            <p className="mt-3">{t.reviews.empty}</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {reviews.map((r) => (
              <article key={r.id} className="card p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-navy-900">{r.name}</p>
                    <p className="text-xs text-slate-500">{r.locality}</p>
                  </div>
                  <StarRating value={r.rating} />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{r.comment}</p>
              </article>
            ))}
          </div>
        )}
      </div>
      <div className="lg:col-span-5">
        {state.ok ? (
          <div className="card p-8 text-center">
            <CheckCircle2 size={40} className="mx-auto text-leaf-600" />
            <p className="mt-3 font-bold text-navy-900">{t.reviews.success}</p>
          </div>
        ) : (
          <form action={action} className="card p-6">
            <h3 className="text-lg font-extrabold text-navy-900">{t.reviews.title}</h3>
            <div className="mt-4">
              <label className="label" htmlFor="review-rating">
                {t.reviews.rating}
              </label>
              <div className="flex gap-1" id="review-rating" role="radiogroup" aria-label={t.reviews.rating}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <button key={i} type="button" onClick={() => setRating(i)} aria-label={`${i}`} className="rounded p-0.5">
                    <Star size={26} className={cx("transition", i <= rating ? "fill-saffron-500 text-saffron-500" : "fill-slate-200 text-slate-200 hover:fill-slate-300")} />
                  </button>
                ))}
              </div>
              <input type="hidden" name="rating" value={rating} />
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="review-name">
                  {t.reviews.name}
                </label>
                <input id="review-name" name="name" required className="input" maxLength={80} />
              </div>
              <div>
                <label className="label" htmlFor="review-locality">
                  {t.reviews.locality}
                </label>
                <input id="review-locality" name="locality" className="input" maxLength={80} />
              </div>
            </div>
            <div className="mt-3">
              <label className="label" htmlFor="review-comment">
                {t.reviews.comment}
              </label>
              <textarea id="review-comment" name="comment" required rows={3} className="input" maxLength={800} placeholder={t.reviews.commentPlaceholder} />
            </div>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <button type="submit" disabled={pending} className="btn btn-primary mt-4 w-full">
              {pending && <Loader2 size={16} className="animate-spin" />}
              {pending ? t.common.submitting : t.reviews.submit}
            </button>
            {error && <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>}
            <p className="mt-3 text-xs text-slate-500">{t.reviews.note}</p>
          </form>
        )}
      </div>
    </div>
  );
}

function StarRating({ value }: { value: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${value}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={14} className={i <= value ? "fill-saffron-500 text-saffron-500" : "fill-slate-200 text-slate-200"} />
      ))}
    </span>
  );
}
