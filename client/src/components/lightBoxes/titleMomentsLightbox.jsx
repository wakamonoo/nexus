"use client";

import Fallback from "@/assets/fallback.png";
import Avatar from "@/assets/defaultAvatar.png";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { FaHeart, FaTrash } from "react-icons/fa6";
import { useContext, useState } from "react";
import { UserContext } from "@/context/userContext";
import { SocketContext } from "@/context/socketContext";
import ConfirmMomentDeleteModal from "../modals/confirmMomentDeleteModal";
import Link from "next/link";
import { LoaderContext } from "@/context/loaderContext";
import { usePathname } from "next/navigation";

dayjs.extend(relativeTime);

const APP_ENV = process.env.NEXT_PUBLIC_APP_ENV;

let BASE_URL;

if (APP_ENV === "production") {
  BASE_URL = "https://nexus-po8x.onrender.com";
} else if (APP_ENV === "staging") {
  BASE_URL = "https://nexus-test-xxhl.onrender.com";
} else {
  BASE_URL = "http://localhost:4000";
}

export default function TitleMomentsLightbox({
  setShowTitleMomentsLightbox,
  titleMoments = [],
  title,
}) {
  const { user, allUsers, setShowSignInModal } = useContext(UserContext);
  const { momentLoves } = useContext(SocketContext);
  const { setIsLoading } = useContext(LoaderContext);
  const pathname = usePathname();

  const [activeIndex, setActiveIndex] = useState(0);
  const [momentToDelete, setMomentToDelete] = useState(null);

  if (!titleMoments.length || !title) return null;

  const orderedMoments = [
    ...titleMoments.slice(activeIndex),
    ...titleMoments.slice(0, activeIndex),
  ];

  const handleCardClick = () => {
    setActiveIndex((prev) => (prev + 1) % titleMoments.length);
  };

  const handleLove = async (moment, owner) => {
    if (!user) {
      setShowSignInModal(true);
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/api/reacts/momentLove`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          momentId: moment.momentId,
          ownerId: owner.uid,
          userId: user.uid,
          title: title.title,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to react to moment");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <div
        onClick={() => setShowTitleMomentsLightbox(false)}
        className="fixed inset-0 z-150 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative aspect-5/7 w-[min(90vw,57.14vh)]"
        >
          {orderedMoments.map((moment, index) => {
            const isFront = index === 0;
            const owner = allUsers?.find((u) => u.uid === moment.userId);
            const loved = momentLoves?.[moment.momentId] ?? moment.loved ?? [];

            return (
              <div
                key={moment.momentId}
                onClick={isFront ? handleCardClick : undefined}
                className="absolute inset-0 overflow-hidden rounded-2xl border border-panel bg-second shadow-2xl transition-all duration-200 ease-in-out"
                style={{
                  zIndex: orderedMoments.length - index,
                  transform: `translate(${index * 5}px, ${index * 3}px) rotate(${
                    isFront ? 0 : index % 2 === 0 ? -6 : 6
                  }deg) scale(${1 - index * 0.025})`,
                  pointerEvents: isFront ? "auto" : "none",
                }}
              >
                <div className="absolute inset-0 z-0">
                  <img
                    src={moment.image || Fallback.src}
                    alt="Moment Image"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="absolute top-3 flex w-full items-center justify-between px-4">
                  <div className="flex items-center gap-2 rounded-full bg-(--color-panel)/60 px-2 py-1.5">
                    <Link
                      href={`/profile/${owner.uid || ""}`}
                      onClick={(e) => {
                        e.stopPropagation();

                        if (pathname !== `/profile/${owner.uid}`) {
                          setIsLoading(true);
                        }
                      }}
                    >
                      <img
                        src={owner.picture || Avatar.src}
                        alt={owner.name || "User"}
                        loading="lazy"
                        decoding="async"
                        className="h-8 w-8 cursor-pointer rounded-full object-cover"
                      />
                    </Link>

                    <div className="pr-2">
                      <Link
                        href={`/profile/${owner.uid || ""}`}
                        onClick={(e) => {
                          e.stopPropagation();

                          if (pathname !== `/profile/${owner.uid}`) {
                            setIsLoading(true);
                          }
                        }}
                        className="block max-w-32 cursor-pointer truncate text-sm font-bold leading-none"
                      >
                        {owner.name || "Unknown"}
                      </Link>

                      <p className="text-xs text-vibe">
                        {(() => {
                          const diffWeeks = dayjs().diff(
                            dayjs(moment.createdAt),
                            "week",
                          );

                          if (diffWeeks < 1) {
                            return dayjs(moment.createdAt).fromNow();
                          }

                          return new Date(moment.createdAt).toLocaleDateString(
                            [],
                            {
                              month: "short",
                              day: "2-digit",
                              year: "numeric",
                            },
                          );
                        })()}
                      </p>
                    </div>
                  </div>

                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLove(moment, owner);
                    }}
                    className="group flex cursor-pointer items-center gap-2 transition-all duration-200"
                  >
                    <span className="text-xs text-vibe opacity-60">
                      {loved.length}
                    </span>

                    <FaHeart
                      className={`text-xl group-hover:scale-110 group-active:scale-110 ${
                        loved.includes(user?.uid) ? "text-accent" : "text-vibe"
                      }`}
                    />
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between bg-linear-to-t from-black/90 via-black/60 to-transparent px-4 pb-4 pt-20">
                  <div className="flex min-w-0 flex-col">
                    {moment.caption && (
                      <p className="mb-3 text-sm leading-relaxed">
                        {moment.caption}
                      </p>
                    )}

                  </div>

                  {user?.uid === owner.uid && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setMomentToDelete(moment.momentId);
                      }}
                      className="ml-3 cursor-pointer"
                    >
                      <FaTrash className="text-xl transition-all duration-200 hover:text-accent active:text-accent" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {momentToDelete && (
        <ConfirmMomentDeleteModal
          momentToDelete={momentToDelete}
          setShowConfirmMomentDeleteModal={(value) => {
            if (!value) setMomentToDelete(null);
          }}
          setShowMomentLightbox={setShowTitleMomentsLightbox}
        />
      )}
    </>
  );
}
