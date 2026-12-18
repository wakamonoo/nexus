"use client";
import { useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { TitleContext } from "@/context/titleContext";
import { useParams } from "next/navigation";
import {
  FaAngleLeft,
  FaCrown,
  FaHourglassHalf,
  FaPlay,
  FaQuoteLeft,
  FaVideoSlash,
} from "react-icons/fa";
import {
  Bs1CircleFill,
  BsInfoCircle,
  BsThreeDotsVertical,
} from "react-icons/bs";
import { TbEyeSpark } from "react-icons/tb";
import { FiCamera, FiCheckCircle } from "react-icons/fi";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { LoaderContext } from "@/context/loaderContext";
import ShowLoader from "@/components/loaders/titleInfoLoader";
import AddReviewModal from "@/components/modals/addReviewModal";
import { UserContext } from "@/context/userContext";
import {
  MdClose,
  MdOutlineReviews,
  MdRateReview,
  MdVisibility,
} from "react-icons/md";
import TitleOptions from "@/components/options/titleOptions";
import { GiEyeShield, GiTrophy } from "react-icons/gi";
import SecondaryCircledButton from "@/components/buttons/secondaryCircledButton";
import SecondaryCircledLink from "@/components/links/secondaryCircledLink";
import ConfirmReviewDeleteModal from "@/components/modals/confirmReviewDeleteModal";
import dayjs from "dayjs";
import Avatar from "@/assets/defaultAvatar.png";
import relativeTime from "dayjs/plugin/relativeTime";
import { RiLockFill } from "react-icons/ri";
import ScrollContainer from "react-indiana-drag-scroll";
import {
  BiDotsHorizontalRounded,
  BiDownvote,
  BiSolidDownvote,
  BiSolidUpvote,
  BiUpvote,
} from "react-icons/bi";
import Swal from "sweetalert2";
import { SocketContext } from "@/context/socketContext";
import RegularButton from "@/components/buttons/regularButton";
import TitleInfoLoader from "@/components/loaders/titleInfoLoader";
import TitleReviewsLoader from "@/components/loaders/titleReviewsLoader";
import ReviewOptions from "@/components/options/reviewOptions";
import { MomentContext } from "@/context/momentContext";
import { PiCameraSlash } from "react-icons/pi";
import TitleMomentsLightbox from "@/components/lightBoxes/titleMomentsLightbox";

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

export default function Title() {
  const { allUsersLoading } = useContext(UserContext);
  const { getTitleMoments, titleMoments } = useContext(MomentContext);
  const { reviewToDelete, setReviewToDelete } = useContext(TitleContext);
  const { titleId } = useParams();
  const router = useRouter();
  const [title, setTitle] = useState(null);
  const [currentTitleRank, setCurrentTitleRank] = useState(null);
  const [showSum, setShowSum] = useState(false);
  const { setIsLoading, startActionLoading, finishActionLoading } =
    useContext(LoaderContext);
  const [showTitleMomentsLightbox, setShowTitleMomentsLightbox] =
    useState(false);
  const [showAddReviewModal, setShowAddReviewModal] = useState(false);
  const [showTitleMenu, setShowTitleMenu] = useState(false);
  const { user, allUsers, setShowSignInModal } = useContext(UserContext);
  const [showConfirmReviewDeleteModal, setShowConfirmReviewDeleteModal] =
    useState(false);
  const [selectedReview, setSelectedReview] = useState(null);
  const [revealedReviews, setRevealedReviews] = useState([]);
  const { reviewVotes } = useContext(SocketContext);
  const voteRequestsInFlight = useRef(new Set());

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const getTitle = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/titles/titleGet/${titleId}`);

        if (!res.ok) {
          throw new Error("failed to fetch title");
        }

        const data = await res.json();

        setTitle(data.title);
        setCurrentTitleRank(data.rank);
      } catch (err) {
        console.error(err);
        setTitle(null);
        setCurrentTitleRank(null);
      }
    };

    getTitle();
  }, [titleId]);

  const doneReview = title?.reviews?.some(
    (review) => review.userId === user?.uid,
  );

  const doneRank = allUsers?.some(
    (u) =>
      u.uid === user?.uid &&
      u.rankings?.some((ranking) => ranking.titleId === titleId),
  );

  const firstReview = title?.reviews?.sort(
    (a, b) => new Date(a.date) - new Date(b.date),
  )[0];

  useEffect(() => {
    if (titleId) {
      getTitleMoments(titleId);
    }
  }, [titleId]);

  const hasMoments = titleMoments?.length > 0;

  const topRankedNumber =
    allUsers
      ?.flatMap((user) => user.rankings || [])
      .filter((r) => r.titleId === title?.titleId && r.rank === 1).length || 0;

  const handleVote = async (reviewId, vote) => {
    if (!user?.uid) {
      setShowSignInModal();
      return;
    }
    const actionId = `vote-review:${reviewId}:${user.uid}`;
    if (voteRequestsInFlight.current.has(actionId)) return;
    if (!startActionLoading(actionId, "Submitting vote...")) return;
    voteRequestsInFlight.current.add(actionId);

    try {
      await fetch(`${BASE_URL}/api/reacts/reviewVote/${reviewId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.uid,
          vote,
        }),
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        toast: true,
        position: "bottom-start",
        title: "Vote failed!",
        icon: "error",
        timer: 2000,
        showConfirmButton: false,
        background: "var(--color-secondary)",
        iconColor: "var(--color-accent)",
        customClass: {
          popup:
            "!w-full !max-w-xs !inline-flex !items-center !justify-center !border !border-(--color-panel) !text-normal !rounded-lg !shadow-lg !px-4 !py-2",
          title: "!text-base !font-semibold !text-(--color-text) !leading-4.5",
        },
      });
    } finally {
      voteRequestsInFlight.current.delete(actionId);
      finishActionLoading(actionId);
    }
  };

  const crewJobPriotity = {
    Director: 1,
    Producer: 10,
    "Executive Producer": 11,
    "Co-Producer": 12,
    "Associate Producer": 13,
    "Line Producer": 14,
    "Supervising Producer": 15,
    Writer: 20,
    Screenplay: 21,
    Story: 22,
    Teleplay: 23,
    "Original Story": 24,
    Casting: 30,
    "Casting Director": 31,
    "Casting Associate": 32,
    Editor: 40,
    "Additional Editor": 41,
    "Director of Photography": 50,
    Cinematography: 51,
    "Assistant Director": 60,
    "Second Unit Director": 61,
    "Additional Directing": 62,
    "Camera Operator": 70,
    "Steadicam Operator": 71,
    "Camera Technician": 72,
    "Production Design": 80,
    "Art Direction": 81,
    "Set Direction": 82,
    "Set Designer": 83,
    "Visual Effects Supervisor": 90,
    "Visual Effects Producer": 91,
    "Visual Effects": 92,
    "Special Effects Supervisor": 93,
    "Stunt Coordinator": 100,
    Stunts: 101,
    "Stunt Double": 102,
    "Original Music Composer": 110,
    Composer: 111,
    "Music Supervisor": 112,
    "Music Editor": 113,
    Sound: 120,
    "Sound Designer": 121,
    "Sound Re-recording Mixer": 122,
    "Costume Design": 130,
    "Costume Supervisor": 131,
    Makeup: 140,
    "Makeup Artist": 141,
    Hair: 142,
    "Hair Department": 143,
  };

  const getJobPriority = (job) => crewJobPriotity[job] ?? 999;

  const sortedCrew = [...(title?.crew || [])].sort(
    (a, b) => getJobPriority(a.job) - getJobPriority(b.job),
  );

  return (
    <>
      <div
        onClick={() => {
          setShowTitleMenu(false);
          setSelectedReview(null);
        }}
        className="p-2 sm:px-4 md:px-8 lg:px-16 bg-linear-to-b from-(--color-secondary) to-(--color-bg)"
      >
        <div className="flex justify-between py-4 ">
          <FaAngleLeft
            onClick={() => router.back()}
            className="text-2xl cursor-pointer"
          />
          <div className="relative">
            <BsThreeDotsVertical
              onClick={(e) => {
                e.stopPropagation();
                setShowTitleMenu((prev) => !prev);
              }}
              className={`text-2xl cursor-pointer ${title?.status === "released" ? "flex" : "hidden"}`}
            />
            {showTitleMenu && (
              <TitleOptions
                setShowTitleMenu={setShowTitleMenu}
                titleId={title.titleId}
                hasReview={doneReview}
                hasRank={doneRank}
              />
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-[3fr_1fr] md:gap-8 md:h-[calc(100vh-6rem)]">
          {!title ? (
            <TitleInfoLoader />
          ) : (
            <div className="md:sticky md:top-0 min-w-0">
              <div className="flex justify-between items-center gap-2 w-full">
                <div className="w-56 md:w-56 lg:w-72 h-full float-right">
                  <div className="flex relative items-center">
                    <img
                      src={
                        title.poster
                          ? `https://image.tmdb.org/t/p/w500${title.poster}`
                          : "/fallback.png"
                      }
                      alt={title.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto rounded"
                    />
                    <Link
                      href="/trustAndLegality"
                      onClick={() => setIsLoading(true)}
                      className="absolute top-2 right-2 cursor-pointer opacity-70"
                    >
                      <BsInfoCircle className="text-normal" />
                    </Link>
                    <div className="flex flex-col absolute top-2 left-2 gap-2 opacity-70">
                      <div className="flex items-center gap-1">
                        <GiTrophy className="text-xs" />
                        <p className="text-xs text-vibe font-extralight">
                          {topRankedNumber}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <TbEyeSpark className="text-xs" />
                        <p className="text-xs text-vibe font-extralight">
                          {title.watchCount ? title.watchCount?.length : 0}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-full">
                  <div>
                    <h4 className="text-xl font-bold text-normal leading-4.5 max-w-[80%]">
                      {title.title}{" "}
                      <span className="font-normal text-sm">
                        {title.mediaType === "tv"
                          ? title.first_air_date && title.last_air_date
                            ? new Date(title.first_air_date).getFullYear() ===
                              new Date(title.last_air_date).getFullYear()
                              ? format(new Date(title.first_air_date), "yyyy")
                              : `${format(new Date(title.first_air_date), "yyyy")} - ${format(new Date(title.last_air_date), "yyyy")}`
                            : title.first_air_date
                              ? format(new Date(title.first_air_date), "yyyy")
                              : ""
                          : title.release_date
                            ? format(new Date(title.release_date), "yyyy")
                            : ""}
                      </span>
                    </h4>
                    <p className="text-sm text-vibe">
                      {title.duration
                        ? `${title.duration} minutes`
                        : title.episode
                          ? `${title.episode} episodes`
                          : "No data"}{" "}
                      | {title.type || "Unknown"}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {title?.genres?.length > 0 ? (
                        title?.genres.map((genre) => (
                          <span
                            key={genre.id}
                            className="px-2 py-1 text-xs border border-panel text-vibe whitespace-nowrap rounded-full"
                          >
                            {genre.name}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-vibe opacity-60">
                          No genres available
                        </span>
                      )}
                    </div>
                  </div>

                  {currentTitleRank && (
                    <div className="flex items-center gap-2 bg-zeus w-fit px-2 py-1 my-2 rounded-lg">
                      <GiTrophy className="text-sm text-vibe opacity-70" />
                      <span className="text-xs uppercase tracking-[0.2em] text-vibe font-bold">
                        {currentTitleRank === 1
                          ? "Nexus Goat"
                          : `Rank ${currentTitleRank}`}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-4 mt-2">
                {title.productionCompanies?.length > 0 && (
                  <div>
                    <p className="text-sm font-bold text-vibe mb-2">
                      Production
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {title.productionCompanies.map((company) => (
                        <div
                          key={company.tmdbId}
                          className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-panel bg-second"
                        >
                          {company.logoPath ? (
                            <img
                              src={`https://image.tmdb.org/t/p/w200${company.logoPath}`}
                              alt={company.name}
                              loading="lazy"
                              decoding="async"
                              className="w-auto h-6 max-w-24 object-contain"
                            />
                          ) : (
                            <span className="text-xs text-normal">
                              {company.name}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {title.networks?.length > 0 && (
                  <div>
                    <p className="text-sm font-bold text-vibe mb-2">Network</p>

                    <div className="flex flex-wrap gap-2">
                      {title.networks.map((network) => (
                        <div
                          key={network.tmdbId}
                          className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-panel bg-second"
                        >
                          {network.logoPath ? (
                            <img
                              src={`https://image.tmdb.org/t/p/w200${network.logoPath}`}
                              alt={network.name}
                              loading="lazy"
                              decoding="async"
                              className="w-auto h-7 max-w-24 object-contain"
                            />
                          ) : (
                            <span className="text-xs text-normal">
                              {network.name}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  {title.productionCountries?.length > 0 && (
                    <p className="text-sm text-vibe">
                      <span className="font-bold">
                        {title.productionCountries?.length === 1
                          ? "Country"
                          : "Countries"}
                        :{" "}
                      </span>{" "}
                      {title.productionCountries
                        .map((country) => country.name)
                        .join(", ")}
                    </p>
                  )}

                  {title.spokenLanguages?.length > 0 && (
                    <p className="text-sm text-vibe">
                      <span className="font-bold">Languages:</span>{" "}
                      {title.spokenLanguages
                        .map(
                          (language) => language.english_name || language.name,
                        )
                        .join(", ")}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 items-center mt-2">
                {title.trailer ? (
                  <a
                    href={
                      title.trailer.startsWith("http")
                        ? title.trailer
                        : `https://www.youtube.com/watch?v=${title.trailer}`
                    }
                  >
                    <SecondaryCircledButton>
                      <FaPlay className="text-xs" />

                      <span className="mt-1 font-bold text-normal text-xs">
                        Watch Trailer
                      </span>
                    </SecondaryCircledButton>
                  </a>
                ) : (
                  <SecondaryCircledButton disabled>
                    <FaVideoSlash className="text-xs" />

                    <span className="mt-1 font-bold text-normal text-xs">
                      Unavailable
                    </span>
                  </SecondaryCircledButton>
                )}

                <SecondaryCircledButton
                  onClick={() => {
                    user
                      ? setShowAddReviewModal(true)
                      : setShowSignInModal(true);
                  }}
                  disabled={doneReview || title?.status === "upcoming"}
                  className={`${doneReview ? "bg-(--color-zeus)/60!" : ""}`}
                >
                  {doneReview ? (
                    <FiCheckCircle className="text-xs" />
                  ) : (
                    <MdOutlineReviews className="text-xs" />
                  )}

                  <p className="mt-1 font-bold text-normal text-xs">
                    {title?.status === "upcoming"
                      ? "Unavailable"
                      : doneReview
                        ? "Reviewed"
                        : "Add Review"}
                  </p>
                </SecondaryCircledButton>

                {hasMoments ? (
                  <SecondaryCircledButton
                    onClick={() => setShowTitleMomentsLightbox(true)}
                  >
                    <FiCamera className="text-xs" />

                    <span className="mt-1 font-bold text-normal text-xs">
                      Moments
                    </span>
                  </SecondaryCircledButton>
                ) : (
                  <SecondaryCircledButton disabled>
                    <PiCameraSlash className="text-xs" />

                    <span className="mt-1 font-bold text-normal text-xs">
                      Empty Moments
                    </span>
                  </SecondaryCircledButton>
                )}

                {user &&
                title?.category !== "legacy" &&
                title?.category !== "adjacent" &&
                title?.status !== "upcoming" ? (
                  <SecondaryCircledLink
                    href="/powerboard"
                    className={`${doneRank ? "bg-(--color-zeus)/60!" : ""}`}
                  >
                    {doneRank ? (
                      <FiCheckCircle className="text-xs" />
                    ) : title?.category === "mcu" ? (
                      <FaCrown className="text-xs" />
                    ) : (
                      <RiLockFill className="text-xs" />
                    )}

                    <p className="mt-1 font-bold text-normal text-xs">
                      {title?.status === "upcoming"
                        ? "Unavailable"
                        : title?.category === "mcu"
                          ? doneRank
                            ? "Ranked"
                            : "Rank It"
                          : title?.category === "legacy"
                            ? "Legacy Title"
                            : "Adjacent Title"}
                    </p>
                  </SecondaryCircledLink>
                ) : (
                  <SecondaryCircledButton
                    disabled={
                      title?.category === "legacy" ||
                      title?.category === "adjacent" ||
                      title?.status === "upcoming"
                    }
                    onClick={() => {
                      if (!user) setShowSignInModal(true);
                    }}
                    className={`${doneRank ? "bg-(--color-zeus)/60!" : ""}`}
                  >
                    {doneRank ? (
                      <FiCheckCircle className="text-xs" />
                    ) : title?.category === "mcu" ? (
                      <FaCrown className="text-xs" />
                    ) : (
                      <RiLockFill className="text-xs" />
                    )}

                    <p className="font-bold text-normal text-xs">
                      {title?.status === "upcoming"
                        ? "Unavailable"
                        : title?.category === "mcu"
                          ? doneRank
                            ? "Ranked"
                            : "Rank It"
                          : title?.category === "legacy"
                            ? "Legacy Title"
                            : "Adjacent Title"}
                    </p>
                  </SecondaryCircledButton>
                )}
              </div>

              <div className="py-2 border-t border-panel mt-4">
                {title.category === "mcu" ? (
                  <p className="text-base text-normal text-vibe">
                    Takes place during{" "}
                    <span className="font-bold">{title.timeline}</span>, within{" "}
                    <span className="font-bold">{title.universe}</span>
                  </p>
                ) : title.category === "legacy" ? (
                  <p className="text-base text-normal text-vibe">
                    Connected to{" "}
                    <span className="font-bold">{title.connections}</span>{" "}
                    through <span className="font-bold">{title.universe}</span>
                  </p>
                ) : (
                  <p className="text-base text-normal text-vibe">
                    Outside main continuity
                  </p>
                )}
                <p
                  onClick={() => setShowSum(!showSum)}
                  className={`leading-4.5 mt-4 text-base text-normal text-vibe text-justify cursor-pointer ${
                    !showSum ? "line-clamp-4" : ""
                  }`}
                >
                  {title.summary}
                </p>
              </div>

              <div className="mt-2 mb-4 ">
                <p className="text-sm font-bold p-2 text-vibe">Cast</p>
                <ScrollContainer
                  className="flex overflow-x-auto cursor-grab active:cursor-grabbing select-none scrollbar-hide md:scrollbar w-full"
                  vertical
                  horizontal
                >
                  {title.cast?.length > 0 ? (
                    <div className="flex gap-4 w-max">
                      {title.cast?.map((unit) => (
                        <Link
                          href={`/titles/${unit.tmdbId}`}
                          key={unit.tmdbId}
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsLoading(true);
                          }}
                          className="flex flex-col w-24 shrink-0 gap-2 cursor-pointer bg-second rounded"
                        >
                          <img
                            src={
                              unit.profilePath
                                ? `https://image.tmdb.org/t/p/w500${unit.profilePath}`
                                : Avatar.src
                            }
                            alt={unit.name}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-24 object-cover rounded"
                          />
                          <div className="px-2 pb-2">
                            <p className="text-sm truncate">{unit.name}</p>
                            <p className="text-xs text-vibe opacity-60 line-clamp-2">
                              {unit.character}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col w-full justify-center items-center bg-second p-4 rounded">
                      <p className="text-sm text-panel font-normal">
                        No cast information available
                      </p>
                    </div>
                  )}
                </ScrollContainer>
              </div>
              <div className="mt-2 mb-4">
                <p className="text-sm font-bold p-2 text-vibe">Crew</p>

                <ScrollContainer
                  className="flex overflow-x-auto cursor-grab active:cursor-grabbing select-none scrollbar-hide md:scrollbar w-full"
                  vertical
                  horizontal
                >
                  {sortedCrew?.length > 0 ? (
                    <div className="flex gap-4 w-max">
                      {sortedCrew.map((unit) => (
                        <Link
                          href={`/titles/${unit.tmdbId}`}
                          key={`${unit.tmdbId}-${unit.job}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsLoading(true);
                          }}
                          className="flex flex-col w-24 shrink-0 gap-2 cursor-pointer bg-second rounded"
                        >
                          <img
                            src={
                              unit.profilePath
                                ? `https://image.tmdb.org/t/p/w500${unit.profilePath}`
                                : Avatar.src
                            }
                            alt={unit.name}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-24 object-cover rounded"
                          />

                          <div className="px-2 pb-2">
                            <p className="text-sm truncate">{unit.name}</p>

                            <p className="text-xs text-vibe opacity-60 line-clamp-2">
                              {unit.job}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col w-full justify-center items-center bg-second p-4 rounded">
                      <p className="text-sm text-panel font-normal">
                        No crew information available
                      </p>
                    </div>
                  )}
                </ScrollContainer>
              </div>
            </div>
          )}
          {!title || allUsersLoading ? (
            <TitleReviewsLoader />
          ) : (
            <div className="flex flex-col gap-4 py-4 md:pt-0 md:overflow-y-auto scrollbar-hide border-t border-panel md:border-none mt-4 md:mt-0">
              {!title.reviews || title.reviews?.length === 0 ? (
                <>
                  {title?.status === "released" ? (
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
                    <div className="flex h-full w-full justify-center items-center my-16">
                      <div className="flex flex-col gap-2 items-center justify-center">
                        <div className="w-14 h-14 rounded-full border border-panel flex items-center justify-center">
                          <FaHourglassHalf className="text-5xl text-vibe opacity-60 p-2" />
                        </div>
                        <div className="w-40 text-center">
                          <p className="text-xs text-vibe opacity-60 leading-tight">
                            Title coming soon.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                title.reviews
                  ?.sort((a, b) => new Date(b.date) - new Date(a.date))
                  .map((review) => {
                    const reviewOwner = allUsers.find(
                      (u) => u.uid === review.userId,
                    );
                    const realtimeVote = reviewVotes[review.reviewId];
                    const upvotes =
                      realtimeVote?.upvotes ?? review.upvotes ?? [];
                    const downvotes =
                      realtimeVote?.downvotes ?? review.downvotes ?? [];
                    return (
                      <div key={review.reviewId}>
                        <div className="bg-linear-to-b from-(--color-panel) to-(--color-secondary) border border-(--color-secondary) rounded-2xl p-2 relative ">
                          {review.userId === user?.uid && (
                            <div className="absolute top-2 right-2">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedReview(review.reviewId);
                                }}
                                className="cursor-pointer"
                              >
                                <BiDotsHorizontalRounded className="text-base " />
                              </button>
                              {selectedReview === review.reviewId && (
                                <ReviewOptions
                                  review={review}
                                  setSelectedReview={setSelectedReview}
                                  setReviewToDelete={setReviewToDelete}
                                  setShowConfirmReviewDeleteModal={
                                    setShowConfirmReviewDeleteModal
                                  }
                                />
                              )}
                            </div>
                          )}
                          {review.date === firstReview.date && (
                            <div className="flex absolute top-2 left-10">
                              <Bs1CircleFill className="text-xl text-zeus" />
                            </div>
                          )}

                          <div className="flex items-center gap-2">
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
                                className="w-12 h-12 object-cover rounded-full cursor-pointer"
                              />
                            </Link>
                            <div className="flex flex-col">
                              <Link
                                href={`/profile/${reviewOwner?.uid}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setIsLoading(true);
                                }}
                                className="cursor-pointer text-base mt-2 font-bold leading-none"
                              >
                                {reviewOwner?.name}
                              </Link>
                              <p className="text-xs text-vibe">
                                {(() => {
                                  const diffWeeks = dayjs().diff(
                                    dayjs(review.date),
                                    "week",
                                  );
                                  if (diffWeeks < 1) {
                                    return dayjs(review.date).fromNow();
                                  }
                                  return new Date(
                                    review.date,
                                  ).toLocaleDateString([], {
                                    month: "short",
                                    day: "2-digit",
                                    year: "numeric",
                                  });
                                })()}
                              </p>
                            </div>
                          </div>
                          <div className="border-t border-(--color-vibranium)/20 mt-2">
                            <div className="flex items-start mt-2">
                              <div className="flex items-center justify-center w-8 h-8 shrink-0">
                                <FaQuoteLeft className="text-xs opacity-60" />
                              </div>

                              <div className="relative flex-1 min-w-0">
                                {review.isSpoiler &&
                                !revealedReviews.includes(review.reviewId) ? (
                                  <div className="relative">
                                    <p className="text-base text-vibe leading-tight mt-2 blur-md select-none">
                                      {review.textReview}
                                    </p>

                                    <div className="absolute inset-0 flex items-center justify-center">
                                      <button
                                        onClick={() =>
                                          setRevealedReviews((prev) => [
                                            ...prev,
                                            review.reviewId,
                                          ])
                                        }
                                        className="flex items-center justify-center gap-0.5 bg-panel border border-(--color-vibranium) rounded-full px-4 py-2 text-xs font-bold text-normal hover:bg-(--color-secondary) active:bg-(--color-secondary) transition=all duration-200 cursor-pointer"
                                      >
                                        <GiEyeShield className="text-xs text-muted shrink-0" />
                                        <p className="text-xs text-muted">
                                          Read Spoiler
                                        </p>
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  <p className="text-base text-vibe leading-tight mt-2 whitespace-pre-wrap">
                                    {review.textReview}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-end  mt-4 px-2 gap-2">
                            <div className="flex items-center rounded-full bg-panel py-2 px-4 gap-2">
                              {upvotes.includes(user?.uid) ? (
                                <BiSolidUpvote
                                  onClick={() =>
                                    handleVote(review.reviewId, "up")
                                  }
                                  className={`text-base text-accent cursor-pointer transition-all duration-200 hover:scale-125 active:scale-125}`}
                                />
                              ) : (
                                <BiUpvote
                                  onClick={() =>
                                    handleVote(review.reviewId, "up")
                                  }
                                  className={`text-base cursor-pointer transition-all duration-200 hover:scale-125 active:scale-125}`}
                                />
                              )}
                              <span className="text-xs opacity-60">
                                {upvotes.length - downvotes.length}
                              </span>
                              {downvotes.includes(user?.uid) ? (
                                <BiSolidDownvote
                                  onClick={() =>
                                    handleVote(review.reviewId, "down")
                                  }
                                  className={`text-base text-accent cursor-pointer transition-all duration-200 hover:scale-125 active:scale-125}`}
                                />
                              ) : (
                                <BiDownvote
                                  onClick={() =>
                                    handleVote(review.reviewId, "down")
                                  }
                                  className={`text-base cursor-pointer transition-all duration-200 hover:scale-125 active:scale-125}`}
                                />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
              )}
            </div>
          )}
        </div>
      </div>
      {showAddReviewModal && (
        <AddReviewModal
          setShowAddReviewModal={setShowAddReviewModal}
          titleId={titleId}
          setTitle={setTitle}
        />
      )}
      {showTitleMomentsLightbox && title && (
        <TitleMomentsLightbox
          setShowTitleMomentsLightbox={setShowTitleMomentsLightbox}
          titleMoments={titleMoments}
          title={title}
        />
      )}
      {showConfirmReviewDeleteModal && (
        <ConfirmReviewDeleteModal
          setShowConfirmReviewDeleteModal={setShowConfirmReviewDeleteModal}
          reviewToDelete={reviewToDelete}
          setTitle={setTitle}
          userId={user?.uid}
        />
      )}
    </>
  );
}
