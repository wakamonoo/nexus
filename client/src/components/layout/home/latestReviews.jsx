import { TitleContext } from "@/context/titleContext";
import { useContext, useEffect, useRef, useState } from "react";
import { FaQuoteLeft } from "react-icons/fa";
import Link from "next/link";
import { MdRateReview } from "react-icons/md";
import ReviewsLoader from "../../loaders/reviewsLoader";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { SocketContext } from "@/context/socketContext";
import { UserContext } from "@/context/userContext";
import { useRouter } from "next/navigation";
import { LoaderContext } from "@/context/loaderContext";
import { GiEyeShield } from "react-icons/gi";

dayjs.extend(relativeTime);

export default function LatestReviews() {
  const { sortedReviews, reviewsLoad, reviewVotes } = useContext(SocketContext);
  const { titles } = useContext(TitleContext);
  const { allUsers } = useContext(UserContext);
  const { setIsLoading } = useContext(LoaderContext);
  const router = useRouter();
  const carouselRef = useRef(null);

  useEffect(() => {
    if (!sortedReviews || sortedReviews.length <= 1) return;

    const carousel = carouselRef.current;
    if (!carousel) return;

    const interval = setInterval(() => {
      const cardWidth = carousel.clientWidth;

      const isAtEnd =
        carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 5;

      if (isAtEnd) {
        carousel.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        carousel.scrollBy({
          left: cardWidth,
          behavior: "smooth",
        });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [sortedReviews]);

  const reviewCard = (
    review,
    index,
    reviewOwner,
    title,
    upvotes,
    downvotes,
  ) => (
    <div
      onClick={() => {
        setIsLoading(true);
        router.push(`/hex/${review.titleId}`);
      }}
      key={index}
      className="group  relative overflow-hidden rounded-3xl border border-panel bg-second cursor-pointer transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
    >
      <div className="relative h-30 overflow-hidden">
        <img
          src={
            title?.backdrop
              ? `https://image.tmdb.org/t/p/w500${title?.backdrop}`
              : "/fallback.png"
          }
          alt={title?.title}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
        />

        <div className="absolute inset-0 bg-linear-to-t from-(--color-secondary) to transparent" />
        <div className="absolute bottom-2 left-4 right-4">
          <p className="text-vibe text-base font-semibold leading-tight line-clamp-2">
            {review.title}
          </p>
        </div>

        <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-(--color-panel)/60 px-2 py-1.5">
          <Link
            href={`/profile/${reviewOwner?.uid}`}
            onClick={(e) => {
              e.stopPropagation();
              setIsLoading(true);
            }}
          >
            <img
              src={reviewOwner?.picture}
              alt={reviewOwner?.name}
              loading="lazy"
              decoding="async"
              className="w-8 h-8 rounded-full object-cover cursor-pointer"
            />
          </Link>
          <div className="pr-2">
            <Link
              href={`/profile/${reviewOwner.uid}`}
              onClick={(e) => {
                e.stopPropagation();
                setIsLoading(true);
              }}
              className="block max-w-32 truncate text-sm font-bold leading-none cursor-pointer"
            >
              {reviewOwner?.name}
            </Link>

            <p className="text-xs text-vibe">
              {(() => {
                const diffWeeks = dayjs().diff(dayjs(review.date), "week");
                if (diffWeeks < 1) {
                  return dayjs(review.date).fromNow();
                }
                return new Date(review.date).toLocaleDateString([], {
                  month: "short",
                  day: "2-digit",
                  year: "numeric",
                });
              })()}
            </p>
          </div>
        </div>
      </div>
      <div className="p-2">
        <div className="flex-1 min-w-0">
          {review.isSpoiler ? (
            <div className="flex items-center justify-center gap-2 mt-2 p-2 rounded-lg bg-panel border border-(--color-secondary)">
              <GiEyeShield className="text-sm text-muted shrink-0" />
              <p className="text-xs text-vibe font-semibold">
                This review contains spoilers
              </p>
            </div>
          ) : (
            <div className="flex items-start">
              <div className="flex items-center justify-center w-8 h-8 shrink-0">
                <FaQuoteLeft className="text-xs opacity-60 shrink-0" />
              </div>
              <p className="text-base text-vibe leading-tight line-clamp-2 mt-2">
                {review.textReview}
              </p>
            </div>
          )}
        </div>
        <div className="p-2 flex justify-end">
          <span className="text-xs opacity-60">
            {upvotes?.length - downvotes?.length}{" "}
            {upvotes?.length - downvotes?.length === 1 ? "upvote" : "upvotes"}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="block lg:hidden mt-2 lg:mt-0">
        <div className="flex items-center gap-2 pb-2">
          <p className="text-base font-bold text-vibe opacity-60">Reviews</p>
          <div className="flex-1 border-t-2 border-panel" />
        </div>
        {reviewsLoad || !titles?.length || !allUsers?.length ? (
          <ReviewsLoader />
        ) : sortedReviews?.length === 0 ? (
          <div className="flex h-full w-full justify-center items-center my-16">
            <div className="flex flex-col gap-2 items-center justify-center">
              <div className="w-14 h-14 rounded-full border border-panel flex items-center justify-center">
                <MdRateReview className="text-5xl text-vibe opacity-60 p-2" />
              </div>
              <div className="w-40 text-center">
                <p className="text-xs text-vibe opacity-60 leading-tight">
                  Claim the first review
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div
            ref={carouselRef}
            className="flex items-center gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
          >
            {sortedReviews?.map((review, index) => {
              const title = titles.find((t) => t.titleId === review.titleId);
              const reviewOwner = allUsers.find((u) => u.uid === review.userId);
              const realtimeVote = reviewVotes[review.reviewId];

              const upvotes = realtimeVote?.upvotes ?? review.upvotes ?? [];
              const downvotes =
                realtimeVote?.downvotes ?? review.downvotes ?? [];
              return (
                <div key={index} className="min-w-full snap-start">
                  {reviewCard(
                    review,
                    index,
                    reviewOwner,
                    title,
                    upvotes,
                    downvotes,
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div
        className={`hidden lg:block ${sortedReviews?.length > 0 ? "h-[calc(100vh-6rem)] overflow-y-auto custom-scroll" : ""}`}
      >
        <div className="flex items-center gap-2 pb-2">
          <p className="text-base font-bold text-vibe opacity-60">Reviews</p>
          <div className="flex-1 border-t-2 border-panel" />
        </div>
        {reviewsLoad || !titles?.length || !allUsers?.length ? (
          <ReviewsLoader />
        ) : sortedReviews?.length === 0 ? (
          <div className="flex h-full w-full justify-center items-center my-16">
            <div className="flex flex-col gap-2 items-center justify-center">
              <div className="w-14 h-14 rounded-full border border-panel flex items-center justify-center">
                <MdRateReview className="text-5xl text-vibe opacity-60 p-2" />
              </div>
              <div className="w-40 text-center">
                <p className="text-xs text-vibe opacity-60 leading-tight">
                  Claim the first review
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex gap-4 flex-col">
            {sortedReviews?.map((review, index) => {
              const title = titles.find((t) => t.titleId === review.titleId);
              const reviewOwner = allUsers.find((u) => u.uid === review.userId);
              const realtimeVote = reviewVotes[review.reviewId];

              const upvotes = realtimeVote?.upvotes ?? review.upvotes ?? [];
              const downvotes =
                realtimeVote?.downvotes ?? review.downvotes ?? [];
              return (
                <div key={index} className="min-w-full snap-start">
                  {reviewCard(
                    review,
                    index,
                    reviewOwner,
                    title,
                    upvotes,
                    downvotes,
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
