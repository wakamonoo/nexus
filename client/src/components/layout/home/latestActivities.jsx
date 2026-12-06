"use client";
import { SocketContext } from "@/context/socketContext";
import { UserContext } from "@/context/userContext";
import { useContext } from "react";
import Avatar from "@/assets/defaultAvatar.png";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import Link from "next/link";
import ActivitiesLoader from "@/components/loaders/activitiesLoader";
import { LoaderContext } from "@/context/loaderContext";

dayjs.extend(relativeTime);

export default function Activities() {
  const { activities } = useContext(SocketContext);
  const { allUsers, allUsersLoading } = useContext(UserContext);
  const { setIsLoading } = useContext(LoaderContext);

  return (
    <div className="mt-2 w-full">
      <div className="flex items-center gap-2 pb-2">
        <p className="text-base font-bold text-vibe opacity-60">
          Latest Activities
        </p>
        <div className="flex-1 border-t-2 border-panel" />
      </div>
      {!activities || allUsersLoading ? (
        <ActivitiesLoader />
      ) : activities.length === 0 ? (
        <div className="rounded-lg border border-panel bg-second px-4 py-2 text-center">
          <p className="text-sm text-vibe opacity-60">No Activities Yet</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {activities.slice(0, 5).map((activity) => {
            const user = allUsers.find((u) => u.uid === activity?.userId);
            const activityUrl =
              activity?.type === "list"
                ? `/hex/lists/${activity?.listId}`
                : activity?.type === "watch"
                  ? `/profile/${activity?.userId}/#library`
                  : activity?.type === "review"
                    ? `/profile/${activity?.userId}/#reviews`
                    : activity?.type === "rank"
                      ? `/profile/${activity?.userId}/#rank`
                      : null;

            return (
              <Link
                href={activityUrl || "#"}
                onClick={(e) => {
                  if (!activityUrl) {
                    e.preventDefault();
                  } else {
                    setIsLoading(true);
                  }
                }}
                key={activity.activityId}
                className="flex items-center gap-2 rounded-lg cursor-pointer border bg-panel border-(--color-secondary) px-4 py-2 transition-all duration-200 active:bg-(--color-secondary) active:-translate-y-0.5 active:border-(--color-panel) hover:bg-(--color-secondary) hover:-translate-y-0.5 hover:border-(--color-panel)"
              >
                <img
                  src={user?.picture || Avatar.src}
                  alt={user?.name || "New user"}
                  loading="lazy"
                  decoding="async"
                  className="w-10 h-10 object-cover rounded-full"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-5 truncate">
                    <span className="font-semibold text-normal ">
                      {user?.name || "New user"}
                    </span>{" "}
                    <span className="text-vibe opacity-60">
                      {activity?.message}
                    </span>
                  </p>
                  <p className="text-xs text-vibe opacity-60">
                    {(() => {
                      const diffWeeks = dayjs().diff(
                        dayjs(activity.date),
                        "week",
                      );
                      if (diffWeeks < 1) {
                        return dayjs(activity.date).fromNow();
                      }
                      return new Date(activity.date).toLocaleDateString([], {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                      });
                    })()}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
