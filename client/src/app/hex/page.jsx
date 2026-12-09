"use client";
import { useEffect, useRef, useState } from "react";
import { FaAngleRight, FaSearch } from "react-icons/fa";
import TitleLoader from "@/components/loaders/titlesLoader";
import Loader from "@/components/loaders/searchLoader";
import { useContext } from "react";
import Link from "next/link";
import { TitleContext } from "@/context/titleContext";
import { LoaderContext } from "@/context/loaderContext";
import NavBar from "@/components/layout/essentials/navBar";
import { MdSearchOff } from "react-icons/md";
import { WatchContext } from "@/context/watchContext";
import { UserContext } from "@/context/userContext";
import { RiArrowLeftWideFill, RiArrowRightWideFill } from "react-icons/ri";
import GoatTitlesStructureMin from "@/components/layout/titlesStructure/goatTitlesStructureMin";
import MostWatchedTitlesStructureMin from "@/components/layout/titlesStructure/mostWatchedTitlesStructureMin";
import TitleCard from "@/components/layout/title/titleCard";
import TitlesLoader from "@/components/loaders/titlesLoader";
import { FaClapperboard } from "react-icons/fa6";
import { BsSearch } from "react-icons/bs";

const APP_ENV = process.env.NEXT_PUBLIC_APP_ENV;

let BASE_URL;

if (APP_ENV === "production") {
  BASE_URL = "https://nexus-po8x.onrender.com";
} else if (APP_ENV === "staging") {
  BASE_URL = "https://nexus-test-xxhl.onrender.com";
} else {
  BASE_URL = "http://localhost:4000";
}

export default function Main() {
  const {
    titles,
    latest,
    chrono,
    release,
    goat,
    popular,
    upcomingTitles,
    releasedLegacyTitles,
    releasedAdjacentTitles,
    titlesLoad,
  } = useContext(TitleContext);
  const { isTitleWatched } = useContext(WatchContext);
  const { setIsLoading } = useContext(LoaderContext);
  const [isScrolled1, setIsScrolled1] = useState(false);
  const [isScrolled2, setIsScrolled2] = useState(false);
  const [isScrolled3, setIsScrolled3] = useState(false);
  const [isScrolled4, setIsScrolled4] = useState(false);
  const [isScrolled5, setIsScrolled5] = useState(false);
  const [isScrolled6, setIsScrolled6] = useState(false);
  const [isScrolled7, setIsScrolled7] = useState(false);
  const [isScrolled8, setIsScrolled8] = useState(false);
  const [isScrolled9, setIsScrolled9] = useState(false);
  const scrollRef1 = useRef(null);
  const scrollRef2 = useRef(null);
  const scrollRef3 = useRef(null);
  const scrollRef4 = useRef(null);
  const scrollRef5 = useRef(null);
  const scrollRef6 = useRef(null);
  const scrollRef7 = useRef(null);
  const scrollRef8 = useRef(null);
  const scrollRef9 = useRef(null);
  const [searchInput, setSearchInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showArrows1, setShowArrows1] = useState(false);
  const [showArrows2, setShowArrows2] = useState(false);
  const [showArrows3, setShowArrows3] = useState(false);
  const [showArrows4, setShowArrows4] = useState(false);
  const [showArrows5, setShowArrows5] = useState(false);
  const [showArrows6, setShowArrows6] = useState(false);
  const [showArrows7, setShowArrows7] = useState(false);
  const [showArrows8, setShowArrows8] = useState(false);
  const [showArrows9, setShowArrows9] = useState(false);
  const [canScroll1, setCanScroll1] = useState(false);
  const [canScroll2, setCanScroll2] = useState(false);
  const [canScroll3, setCanScroll3] = useState(false);
  const [canScroll4, setCanScroll4] = useState(false);
  const [canScroll5, setCanScroll5] = useState(false);
  const [canScroll6, setCanScroll6] = useState(false);
  const [canScroll7, setCanScroll7] = useState(false);
  const [canScroll8, setCanScroll8] = useState(false);
  const [canScroll9, setCanScroll9] = useState(false);

  useEffect(() => {
    const container = document.getElementById("kofi-widget");

    if (!container) return;

    const script = document.createElement("script");

    script.src = "https://storage.ko-fi.com/cdn/widget/Widget_2.js";
    script.type = "text/javascript";
    script.onload = () => {
      if (window.kofiwidget2) {
        window.kofiwidget2.init("Support Us", "#ed1d24", "U5F225NGUC");

        container.innerHTML = window.kofiwidget2.getHTML();
      }
    };

    container.appendChild(script);

    return () => {
      script.remove();
      container.innerHTML = "";
    };
  }, []);

  useEffect(() => {
    const current = scrollRef1.current;
    if (!current) return;

    const handleScroll = () => {
      setIsScrolled1(current.scrollLeft > 0);
    };

    current.addEventListener("scroll", handleScroll);
    return () => {
      current.removeEventListener("scroll", handleScroll);
    };
  }, [latest]);

  useEffect(() => {
    const current = scrollRef2.current;
    if (!current) return;

    const handleScroll = () => {
      setIsScrolled2(current.scrollLeft > 0);
    };

    current.addEventListener("scroll", handleScroll);
    return () => {
      current.removeEventListener("scroll", handleScroll);
    };
  }, [chrono]);

  useEffect(() => {
    const current = scrollRef3.current;
    if (!current) return;

    const handleScroll = () => {
      setIsScrolled3(current.scrollLeft > 0);
    };

    current.addEventListener("scroll", handleScroll);
    return () => {
      current.removeEventListener("scroll", handleScroll);
    };
  }, [release]);

  useEffect(() => {
    const current = scrollRef4.current;
    if (!current) return;

    const handleScroll = () => {
      setIsScrolled4(current.scrollLeft > 0);
    };

    current.addEventListener("scroll", handleScroll);
    return () => {
      current.removeEventListener("scroll", handleScroll);
    };
  }, [goat]);

  useEffect(() => {
    const current = scrollRef5.current;
    if (!current) return;

    const handleScroll = () => {
      setIsScrolled5(current.scrollLeft > 0);
    };

    current.addEventListener("scroll", handleScroll);
    return () => {
      current.removeEventListener("scroll", handleScroll);
    };
  }, [popular]);

  useEffect(() => {
    const current = scrollRef6.current;
    if (!current) return;

    const handleScroll = () => {
      setIsScrolled6(current.scrollLeft > 0);
    };

    current.addEventListener("scroll", handleScroll);
    return () => {
      current.removeEventListener("scroll", handleScroll);
    };
  }, [releasedLegacyTitles]);

  useEffect(() => {
    const current = scrollRef7.current;
    if (!current) return;

    const handleScroll = () => {
      setIsScrolled7(current.scrollLeft > 0);
    };

    current.addEventListener("scroll", handleScroll);
    return () => {
      current.removeEventListener("scroll", handleScroll);
    };
  }, [releasedAdjacentTitles]);

  useEffect(() => {
    const current = scrollRef8.current;
    if (!current) return;

    const handleScroll = () => {
      setIsScrolled8(current.scrollLeft > 0);
    };

    current.addEventListener("scroll", handleScroll);
    return () => {
      current.removeEventListener("scroll", handleScroll);
    };
  }, [titles]);

  useEffect(() => {
    const current = scrollRef9.current;
    if (!current) return;

    const handleScroll = () => {
      setIsScrolled9(current.scrollLeft > 0);
    };

    current.addEventListener("scroll", handleScroll);
    return () => {
      current.removeEventListener("scroll", handleScroll);
    };
  }, [upcomingTitles]);

  useEffect(() => {
    if (!titles) return;
    titles.forEach((unit) => {
      if (unit.image) {
        const img = new window.Image();
        img.src = unit.image;
      }
    });
  }, [titles]);

  const handleTitleSearch = async () => {
    if (!searchInput) return setSearchResults([]);
    try {
      setLoading(true);
      const res = await fetch(
        `${BASE_URL}/api/titles/titleGet?query=${encodeURIComponent(
          searchInput,
        )}`,
      );
      const data = await res.json();
      setSearchResults(data.result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!searchInput) {
      setSearchResults([]);
      return;
    }

    const debounce = setTimeout(() => {
      handleTitleSearch();
    }, 300);

    return () => {
      clearTimeout(debounce);
    };
  }, [searchInput]);

  const handleScrollLeft1 = () => {
    if (scrollRef1.current) {
      scrollRef1.current.scrollBy({
        left: -200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollRight1 = () => {
    if (scrollRef1.current) {
      scrollRef1.current.scrollBy({
        left: 200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollLeft2 = () => {
    if (scrollRef2.current) {
      scrollRef2.current.scrollBy({
        left: -200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollRight2 = () => {
    if (scrollRef2.current) {
      scrollRef2.current.scrollBy({
        left: 200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollLeft3 = () => {
    if (scrollRef3.current) {
      scrollRef3.current.scrollBy({
        left: -200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollRight3 = () => {
    if (scrollRef3.current) {
      scrollRef3.current.scrollBy({
        left: 200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollLeft4 = () => {
    if (scrollRef4.current) {
      scrollRef4.current.scrollBy({
        left: -200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollRight4 = () => {
    if (scrollRef4.current) {
      scrollRef4.current.scrollBy({
        left: 200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollLeft5 = () => {
    if (scrollRef5.current) {
      scrollRef5.current.scrollBy({
        left: -200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollRight5 = () => {
    if (scrollRef5.current) {
      scrollRef5.current.scrollBy({
        left: 200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollLeft6 = () => {
    if (scrollRef6.current) {
      scrollRef6.current.scrollBy({
        left: -200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollRight6 = () => {
    if (scrollRef6.current) {
      scrollRef6.current.scrollBy({
        left: 200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollLeft7 = () => {
    if (scrollRef7.current) {
      scrollRef7.current.scrollBy({
        left: -200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollRight7 = () => {
    if (scrollRef7.current) {
      scrollRef7.current.scrollBy({
        left: 200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollLeft8 = () => {
    if (scrollRef8.current) {
      scrollRef8.current.scrollBy({
        left: -200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollRight8 = () => {
    if (scrollRef8.current) {
      scrollRef8.current.scrollBy({
        left: 200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollLeft9 = () => {
    if (scrollRef9.current) {
      scrollRef9.current.scrollBy({
        left: -200,
        behavior: "smooth",
      });
    }
  };

  const handleScrollRight9 = () => {
    if (scrollRef9.current) {
      scrollRef9.current.scrollBy({
        left: 200,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const refs = [
      [scrollRef1, setCanScroll1],
      [scrollRef2, setCanScroll2],
      [scrollRef3, setCanScroll3],
      [scrollRef4, setCanScroll4],
      [scrollRef5, setCanScroll5],
      [scrollRef6, setCanScroll6],
      [scrollRef7, setCanScroll7],
      [scrollRef8, setCanScroll8],
      [scrollRef9, setCanScroll9],
    ];

    const observers = refs.map(([ref, setCanScroll]) => {
      const el = ref.current;
      if (!el) return null;

      const checkOverflow = () => {
        setCanScroll(el.scrollWidth > el.clientWidth);
      };

      checkOverflow();

      const observer = new ResizeObserver(checkOverflow);
      observer.observe(el);

      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, [
    latest,
    chrono,
    release,
    goat,
    popular,
    releasedLegacyTitles,
    releasedAdjacentTitles,
    titles,
    upcomingTitles,
  ]);

  return (
    <>
      <NavBar />
      <div className="relative bg-brand w-full pt-16 p-2 sm:px-4 md:px-8 lg:px-16">
        <div className="flex gap-4 md:gap-8 w-full justify-end p-4">
          <Link
            href="/hex/lists"
            onClick={() => setIsLoading(true)}
            className="cursor-pointer"
          >
            <p className="text-base opacity-60 transition-all duration-200 hover:font-bold active:font-bold hover:opacity-100 active:opacity-100">
              Lists
            </p>
          </Link>
          <Link
            href="/hex/timeline"
            onClick={() => setIsLoading(true)}
            className="cursor-pointer"
          >
            <p className="text-base opacity-60 transition-all duration-200 hover:font-bold active:font-bold hover:opacity-100 active:opacity-100">
              Timeline
            </p>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex w-full items-center gap-2 bg-panel px-4 py-2 rounded-full">
            <FaSearch className="text-xs text-vibe shrink-0" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Locate titles accross Marvel Sagas..."
              className="w-full outline-none text-base text-normal truncate"
            />
          </div>
          <div id="kofi-widget" />
        </div>

        {loading ? (
          <Loader />
        ) : searchResults.length > 0 ? (
          <div>
            <div className="px-4 py-8">
              <p className="text-sm text-vibe w-full line-clamp-1">
                Search results for{" "}
                <span className="font-bold">"{searchInput}"</span>
              </p>
            </div>
            <div>
              <div className="grid grid-cols-[repeat(auto-fill,104px)] md:grid-cols-[repeat(auto-fill,128px)] justify-center gap-2">
                {searchResults
                  .sort((a, b) => {
                    const dateA =
                      a.mediaType === "tv" ? a.first_air_date : a.release_date;

                    const dateB =
                      b.mediaType === "tv" ? b.first_air_date : b.release_date;

                    return new Date(dateA) - new Date(dateB);
                  })
                  .map((unit) => (
                    <TitleCard
                      key={unit.titleId}
                      unit={unit}
                      isWatched={isTitleWatched(unit.titleId)}
                    />
                  ))}
              </div>
            </div>
          </div>
        ) : searchInput ? (
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="flex flex-col items-center justify-center">
              <MdSearchOff className="text-4xl text-vibe opacity-40" />
              <p className="text-xs text-vibe opacity-40">
                No results for <span className="font-bold">{searchInput}</span>
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-xl">LATEST RELEASES</h1>
                <Link
                  href="/hex/latest"
                  onClick={() => setIsLoading(true)}
                  className={`flex items-center cursor-pointer ${
                    isScrolled1 ? "flex" : "hidden"
                  }`}
                >
                  <p className="text-xs text-vibe">View All</p>
                  <FaAngleRight className="text-vibe text-base" />
                </Link>
              </div>

              <div
                className="relative"
                onMouseEnter={() => setShowArrows1(true)}
                onMouseLeave={() => setShowArrows1(false)}
              >
                <div
                  className={`pointer-events-none absolute z-40 top-0 left-0 w-16 h-full bg-linear-to-r from-(--color-bg)/80  ${
                    showArrows1 && isScrolled1 && canScroll1
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute z-40 top-0 right-0 w-16 h-full bg-linear-to-l from-(--color-bg)/80 ${
                    showArrows1 && canScroll1 ? "opacity-100" : "opacity-0"
                  }`}
                />

                {showArrows1 && isScrolled1 && canScroll1 && (
                  <button
                    onClick={handleScrollLeft1}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 left-1"
                  >
                    <RiArrowLeftWideFill className="text-2xl" />
                  </button>
                )}
                {showArrows1 && canScroll1 && (
                  <button
                    onClick={handleScrollRight1}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 right-1"
                  >
                    <RiArrowRightWideFill className="text-2xl" />
                  </button>
                )}
                <div
                  ref={scrollRef1}
                  className="overflow-x-auto scrollbar-hide"
                >
                  <div className="flex gap-2">
                    {titlesLoad ? (
                      <TitlesLoader />
                    ) : latest.length > 0 ? (
                      latest.map((unit) => (
                        <TitleCard
                          key={unit.titleId}
                          unit={unit}
                          isWatched={isTitleWatched(unit.titleId)}
                        />
                      ))
                    ) : (
                      <div className="flex h-full w-full justify-center items-center my-16">
                        <div className="flex flex-col gap-2 items-center justify-center">
                          <div className="w-14 h-14 rounded-full border border-panel flex items-center justify-center">
                            <FaClapperboard className="text-5xl text-vibe opacity-60 p-2" />
                          </div>
                          <div className="w-40 text-center">
                            <p className="text-xs text-vibe opacity-60 leading-tight">
                              Nothing here to explore yet.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-xl">MCU CHRONOLOGICAL ORDER</h1>
                <Link
                  href="/hex/chrono"
                  onClick={() => setIsLoading(true)}
                  className={`flex items-center cursor-pointer ${
                    isScrolled2 ? "flex" : "hidden"
                  }`}
                >
                  <p className="text-xs text-vibe">View All</p>
                  <FaAngleRight className="text-vibe text-base" />
                </Link>
              </div>
              <div
                className="relative"
                onMouseEnter={() => setShowArrows2(true)}
                onMouseLeave={() => setShowArrows2(false)}
              >
                <div
                  className={`pointer-events-none absolute z-40 top-0 left-0 w-16 h-full bg-linear-to-r from-(--color-bg)/80  ${
                    showArrows2 && isScrolled2 && canScroll2
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute z-40 top-0 right-0 w-16 h-full bg-linear-to-l from-(--color-bg)/80 ${
                    showArrows2 && canScroll2 ? "opacity-100" : "opacity-0"
                  }`}
                />

                {showArrows2 && isScrolled2 && canScroll2 && (
                  <button
                    onClick={handleScrollLeft2}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 left-1"
                  >
                    <RiArrowLeftWideFill className="text-2xl" />
                  </button>
                )}
                {showArrows2 && canScroll2 && (
                  <button
                    onClick={handleScrollRight2}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 right-1"
                  >
                    <RiArrowRightWideFill className="text-2xl" />
                  </button>
                )}
                <div
                  ref={scrollRef2}
                  className="overflow-x-auto scrollbar-hide"
                >
                  <div className="flex gap-2">
                    {titlesLoad ? (
                      <TitlesLoader />
                    ) : chrono.length > 0 ? (
                      chrono.map((unit) => (
                        <TitleCard
                          key={unit.titleId}
                          unit={unit}
                          isWatched={isTitleWatched(unit.titleId)}
                        />
                      ))
                    ) : (
                      <div className="flex h-full w-full justify-center items-center my-16">
                        <div className="flex flex-col gap-2 items-center justify-center">
                          <div className="w-14 h-14 rounded-full border border-panel flex items-center justify-center">
                            <FaClapperBoard className="text-5xl text-vibe opacity-60 p-2" />
                          </div>
                          <div className="w-40 text-center">
                            <p className="text-xs text-vibe opacity-60 leading-tight">
                              Nothing here to explore yet.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-xl">MCU RELEASE ORDER</h1>
                <Link
                  href="/hex/release"
                  onClick={() => setIsLoading(true)}
                  className={`flex items-center cursor-pointer ${
                    isScrolled3 ? "flex" : "hidden"
                  }`}
                >
                  <p className="text-xs text-vibe">View All</p>
                  <FaAngleRight className="text-vibe text-base" />
                </Link>
              </div>

              <div
                className="relative"
                onMouseEnter={() => setShowArrows3(true)}
                onMouseLeave={() => setShowArrows3(false)}
              >
                <div
                  className={`pointer-events-none absolute z-40 top-0 left-0 w-16 h-full bg-linear-to-r from-(--color-bg)/80  ${
                    showArrows3 && isScrolled3 && canScroll3
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute z-40 top-0 right-0 w-16 h-full bg-linear-to-l from-(--color-bg)/80 ${
                    showArrows3 && canScroll3 ? "opacity-100" : "opacity-0"
                  }`}
                />

                {showArrows3 && isScrolled3 && canScroll3 && (
                  <button
                    onClick={handleScrollLeft3}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 left-1"
                  >
                    <RiArrowLeftWideFill className="text-2xl" />
                  </button>
                )}
                {showArrows3 && canScroll3 && (
                  <button
                    onClick={handleScrollRight3}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 right-1"
                  >
                    <RiArrowRightWideFill className="text-2xl" />
                  </button>
                )}
                <div
                  ref={scrollRef3}
                  className="overflow-x-auto scrollbar-hide"
                >
                  <div className="flex gap-2">
                    {titlesLoad ? (
                      <TitlesLoader />
                    ) : release.length > 0 ? (
                      release.map((unit) => (
                        <TitleCard
                          key={unit.titleId}
                          unit={unit}
                          isWatched={isTitleWatched(unit.titleId)}
                        />
                      ))
                    ) : (
                      <div className="flex h-full w-full justify-center items-center my-16">
                        <div className="flex flex-col gap-2 items-center justify-center">
                          <div className="w-14 h-14 rounded-full border border-panel flex items-center justify-center">
                            <FaClapperBoard className="text-5xl text-vibe opacity-60 p-2" />
                          </div>
                          <div className="w-40 text-center">
                            <p className="text-xs text-vibe opacity-60 leading-tight">
                              Nothing here to explore yet.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-xl">GOAT STATUS</h1>
                <Link
                  href="/hex/goat"
                  onClick={() => setIsLoading(true)}
                  className={`flex items-center cursor-pointer ${
                    isScrolled4 ? "flex" : "hidden"
                  }`}
                >
                  <p className="text-xs text-vibe">View All</p>
                  <FaAngleRight className="text-vibe text-base" />
                </Link>
              </div>

              <div
                className="relative"
                onMouseEnter={() => setShowArrows4(true)}
                onMouseLeave={() => setShowArrows4(false)}
              >
                <div
                  className={`pointer-events-none absolute z-40 top-0 left-0 w-16 h-full bg-linear-to-r from-(--color-bg)/80  ${
                    showArrows4 && isScrolled4 && canScroll4
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute z-40 top-0 right-0 w-16 h-full bg-linear-to-l from-(--color-bg)/80 ${
                    showArrows4 && canScroll4 ? "opacity-100" : "opacity-0"
                  }`}
                />

                {showArrows4 && isScrolled4 && canScroll4 && (
                  <button
                    onClick={handleScrollLeft4}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 left-1"
                  >
                    <RiArrowLeftWideFill className="text-2xl" />
                  </button>
                )}
                {showArrows4 && canScroll4 && (
                  <button
                    onClick={handleScrollRight4}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 right-1"
                  >
                    <RiArrowRightWideFill className="text-2xl" />
                  </button>
                )}
                <div
                  ref={scrollRef4}
                  className="overflow-x-auto scrollbar-hide"
                >
                  <GoatTitlesStructureMin />
                </div>
              </div>
            </div>

            <div className="py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-xl">Popular</h1>
                <Link
                  href="/hex/popular"
                  onClick={() => setIsLoading(true)}
                  className={`flex items-center cursor-pointer ${
                    isScrolled5 ? "flex" : "hidden"
                  }`}
                >
                  <p className="text-xs text-vibe">View All</p>
                  <FaAngleRight className="text-vibe text-base" />
                </Link>
              </div>

              <div
                className="relative"
                onMouseEnter={() => setShowArrows5(true)}
                onMouseLeave={() => setShowArrows5(false)}
              >
                <div
                  className={`pointer-events-none absolute z-40 top-0 left-0 w-16 h-full bg-linear-to-r from-(--color-bg)/80  ${
                    showArrows5 && isScrolled5 && canScroll5
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute z-40 top-0 right-0 w-16 h-full bg-linear-to-l from-(--color-bg)/80 ${
                    showArrows5 && canScroll5 ? "opacity-100" : "opacity-0"
                  }`}
                />

                {showArrows5 && isScrolled5 && canScroll5 && (
                  <button
                    onClick={handleScrollLeft5}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 left-1"
                  >
                    <RiArrowLeftWideFill className="text-2xl" />
                  </button>
                )}
                {showArrows5 && canScroll5 && (
                  <button
                    onClick={handleScrollRight5}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 right-1"
                  >
                    <RiArrowRightWideFill className="text-2xl" />
                  </button>
                )}
                <div
                  ref={scrollRef5}
                  className="overflow-x-auto scrollbar-hide"
                >
                  <MostWatchedTitlesStructureMin />
                </div>
              </div>
            </div>

            <div className="py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-xl">MULTIVERSAL CANON</h1>
                <Link
                  href="/hex/multiversalCanon"
                  onClick={() => setIsLoading(true)}
                  className={`flex items-center cursor-pointer ${
                    isScrolled6 ? "flex" : "hidden"
                  }`}
                >
                  <p className="text-xs text-vibe">View All</p>
                  <FaAngleRight className="text-vibe text-base" />
                </Link>
              </div>

              <div
                className="relative"
                onMouseEnter={() => setShowArrows6(true)}
                onMouseLeave={() => setShowArrows6(false)}
              >
                <div
                  className={`pointer-events-none absolute z-40 top-0 left-0 w-16 h-full bg-linear-to-r from-(--color-bg)/80  ${
                    showArrows6 && isScrolled6 && canScroll6
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute z-40 top-0 right-0 w-16 h-full bg-linear-to-l from-(--color-bg)/80 ${
                    showArrows6 && canScroll6 ? "opacity-100" : "opacity-0"
                  }`}
                />

                {showArrows6 && isScrolled6 && canScroll6 && (
                  <button
                    onClick={handleScrollLeft6}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 left-1"
                  >
                    <RiArrowLeftWideFill className="text-2xl" />
                  </button>
                )}
                {showArrows6 && canScroll6 && (
                  <button
                    onClick={handleScrollRight6}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 right-1"
                  >
                    <RiArrowRightWideFill className="text-2xl" />
                  </button>
                )}
                <div
                  ref={scrollRef6}
                  className="overflow-x-auto scrollbar-hide"
                >
                  <div className="flex gap-2">
                    {titlesLoad ? (
                      <TitlesLoader />
                    ) : releasedLegacyTitles.length > 0 ? (
                      [...releasedLegacyTitles]
                        .sort((a, b) => {
                          const dateA =
                            a.mediaType === "tv"
                              ? a.first_air_date
                              : a.release_date;

                          const dateB =
                            b.mediaType === "tv"
                              ? b.first_air_date
                              : b.release_date;

                          return new Date(dateA) - new Date(dateB);
                        })
                        .map((unit) => (
                          <TitleCard
                            key={unit.titleId}
                            unit={unit}
                            isWatched={isTitleWatched(unit.titleId)}
                          />
                        ))
                    ) : (
                      <div className="flex h-full w-full justify-center items-center my-16">
                        <div className="flex flex-col gap-2 items-center justify-center">
                          <div className="w-14 h-14 rounded-full border border-panel flex items-center justify-center">
                            <FaClapperBoard className="text-5xl text-vibe opacity-60 p-2" />
                          </div>
                          <div className="w-40 text-center">
                            <p className="text-xs text-vibe opacity-60 leading-tight">
                              Nothing here to explore yet.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-xl">MARVEL ADJACENT</h1>
                <Link
                  href="/hex/marvelAdjacent"
                  onClick={() => setIsLoading(true)}
                  className={`flex items-center cursor-pointer ${
                    isScrolled7 ? "flex" : "hidden"
                  }`}
                >
                  <p className="text-xs text-vibe">View All</p>
                  <FaAngleRight className="text-vibe text-base" />
                </Link>
              </div>

              <div
                className="relative"
                onMouseEnter={() => setShowArrows7(true)}
                onMouseLeave={() => setShowArrows7(false)}
              >
                <div
                  className={`pointer-events-none absolute z-40 top-0 left-0 w-16 h-full bg-linear-to-r from-(--color-bg)/80  ${
                    showArrows7 && isScrolled7 && canScroll7
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute z-40 top-0 right-0 w-16 h-full bg-linear-to-l from-(--color-bg)/80 ${
                    showArrows7 && canScroll7 ? "opacity-100" : "opacity-0"
                  }`}
                />

                {showArrows7 && isScrolled7 && canScroll7 && (
                  <button
                    onClick={handleScrollLeft7}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 left-1"
                  >
                    <RiArrowLeftWideFill className="text-2xl" />
                  </button>
                )}
                {showArrows7 && canScroll7 && (
                  <button
                    onClick={handleScrollRight7}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 right-1"
                  >
                    <RiArrowRightWideFill className="text-2xl" />
                  </button>
                )}
                <div
                  ref={scrollRef7}
                  className="overflow-x-auto scrollbar-hide"
                >
                  <div className="flex gap-2">
                    {titlesLoad ? (
                      <TitlesLoader />
                    ) : releasedAdjacentTitles.length > 0 ? (
                      [...releasedAdjacentTitles]
                        .sort((a, b) => {
                          const dateA =
                            a.mediaType === "tv"
                              ? a.first_air_date
                              : a.release_date;

                          const dateB =
                            b.mediaType === "tv"
                              ? b.first_air_date
                              : b.release_date;

                          return new Date(dateA) - new Date(dateB);
                        })
                        .map((unit) => (
                          <TitleCard
                            key={unit.titleId}
                            unit={unit}
                            isWatched={isTitleWatched(unit.titleId)}
                          />
                        ))
                    ) : (
                      <div className="flex h-full w-full justify-center items-center my-16">
                        <div className="flex flex-col gap-2 items-center justify-center">
                          <div className="w-14 h-14 rounded-full border border-panel flex items-center justify-center">
                            <FaClapperboard className="text-5xl text-vibe opacity-60 p-2" />
                          </div>
                          <div className="w-40 text-center">
                            <p className="text-xs text-vibe opacity-60 leading-tight">
                              Nothing here to explore yet.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-xl">CINEMATIC CONTINUUM</h1>
                <Link
                  href="/hex/cinematicContinuum"
                  onClick={() => setIsLoading(true)}
                  className={`flex items-center cursor-pointer ${
                    isScrolled8 ? "flex" : "hidden"
                  }`}
                >
                  <p className="text-xs text-vibe">View All</p>
                  <FaAngleRight className="text-vibe text-base" />
                </Link>
              </div>

              <div
                className="relative"
                onMouseEnter={() => setShowArrows8(true)}
                onMouseLeave={() => setShowArrows8(false)}
              >
                <div
                  className={`pointer-events-none absolute z-40 top-0 left-0 w-16 h-full bg-linear-to-r from-(--color-bg)/80  ${
                    showArrows8 && isScrolled8 && canScroll8
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute z-40 top-0 right-0 w-16 h-full bg-linear-to-l from-(--color-bg)/80 ${
                    showArrows8 && canScroll8 ? "opacity-100" : "opacity-0"
                  }`}
                />

                {showArrows8 && isScrolled8 && canScroll8 && (
                  <button
                    onClick={handleScrollLeft8}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 left-1"
                  >
                    <RiArrowLeftWideFill className="text-2xl" />
                  </button>
                )}
                {showArrows8 && canScroll8 && (
                  <button
                    onClick={handleScrollRight8}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 right-1"
                  >
                    <RiArrowRightWideFill className="text-2xl" />
                  </button>
                )}
                <div
                  ref={scrollRef8}
                  className="overflow-x-auto scrollbar-hide"
                >
                  <div className="flex gap-2">
                    {titlesLoad ? (
                      <TitlesLoader />
                    ) : titles.length > 0 ? (
                      titles
                        .filter((title) => title.status === "released")
                        .sort((a, b) => {
                          const dateA =
                            a.mediaType === "tv"
                              ? a.first_air_date
                              : a.release_date;

                          const dateB =
                            b.mediaType === "tv"
                              ? b.first_air_date
                              : b.release_date;

                          return new Date(dateA) - new Date(dateB);
                        })
                        .map((unit) => {
                          return (
                            <TitleCard
                              key={unit.titleId}
                              unit={unit}
                              isWatched={isTitleWatched(unit.titleId)}
                              continuum={true}
                            />
                          );
                        })
                    ) : (
                      <div className="flex h-full w-full justify-center items-center my-16">
                        <div className="flex flex-col gap-2 items-center justify-center">
                          <div className="w-14 h-14 rounded-full border border-panel flex items-center justify-center">
                            <FaClapperBoard className="text-5xl text-vibe opacity-60 p-2" />
                          </div>
                          <div className="w-40 text-center">
                            <p className="text-xs text-vibe opacity-60 leading-tight">
                              Nothing here to explore yet.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-xl">UPCOMING TITLES</h1>
                <Link
                  href="/hex/upcoming"
                  onClick={() => setIsLoading(true)}
                  className={`flex items-center cursor-pointer ${
                    isScrolled9 ? "flex" : "hidden"
                  }`}
                >
                  <p className="text-xs text-vibe">View All</p>
                  <FaAngleRight className="text-vibe text-base" />
                </Link>
              </div>

              <div
                className="relative"
                onMouseEnter={() => setShowArrows9(true)}
                onMouseLeave={() => setShowArrows9(false)}
              >
                <div
                  className={`pointer-events-none absolute z-40 top-0 left-0 w-16 h-full bg-linear-to-r from-(--color-bg)/80  ${
                    showArrows9 && isScrolled9 && canScroll9
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute z-40 top-0 right-0 w-16 h-full bg-linear-to-l from-(--color-bg)/80 ${
                    showArrows9 && canScroll9 ? "opacity-100" : "opacity-0"
                  }`}
                />

                {showArrows9 && isScrolled9 && canScroll9 && (
                  <button
                    onClick={handleScrollLeft9}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 left-1"
                  >
                    <RiArrowLeftWideFill className="text-2xl" />
                  </button>
                )}
                {showArrows9 && canScroll9 && (
                  <button
                    onClick={handleScrollRight9}
                    className="cursor-pointer absolute z-50 top-1/2 -translate-y-1/2 right-1"
                  >
                    <RiArrowRightWideFill className="text-2xl" />
                  </button>
                )}
                <div
                  ref={scrollRef9}
                  className="overflow-x-auto scrollbar-hide"
                >
                  <div className="flex gap-2">
                    {titlesLoad ? (
                      <TitlesLoader />
                    ) : upcomingTitles.length > 0 ? (
                      upcomingTitles
                        .sort((a, b) => {
                          const dateA =
                            a.mediaType === "tv"
                              ? a.first_air_date
                              : a.release_date;

                          const dateB =
                            b.mediaType === "tv"
                              ? b.first_air_date
                              : b.release_date;

                          return new Date(dateA) - new Date(dateB);
                        })
                        .map((unit) => (
                          <TitleCard
                            key={unit.titleId}
                            unit={unit}
                            isWatched={isTitleWatched(unit.titleId)}
                          />
                        ))
                    ) : (
                      <div className="flex h-full w-full justify-center items-center my-16">
                        <div className="flex flex-col gap-2 items-center justify-center">
                          <div className="w-14 h-14 rounded-full border border-panel flex items-center justify-center">
                            <FaClapperBoard className="text-5xl text-vibe opacity-60 p-2" />
                          </div>
                          <div className="w-40 text-center">
                            <p className="text-xs text-vibe opacity-60 leading-tight">
                              Nothing here to explore yet.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
