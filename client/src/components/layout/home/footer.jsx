"use client";
import alt from "@/assets/alt_logo.png";
import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";
import { LoaderContext } from "@/context/loaderContext";
import { usePathname } from "next/navigation";
import RegularLink from "@/components/links/regularLink";
import SecondaryCircledLink from "@/components/links/secondaryCircledLink";
import CircledLink from "@/components/links/circledLink";

export default function Footer() {
  const { setIsLoading } = useContext(LoaderContext);
  const pathname = usePathname();

  return (
    <footer className="w-full mt-14 p-2 sm:px-4 md:px-8 lg:px-16 2xl:px-62 bg-panel">
      <div className="flex items-center justify-center w-full">
        <div className="border-t border-2 border-(--color-secondary) flex-1" />
        <Image
          src={alt}
          alt="Nexus"
          width={0}
          height={0}
          sizes="100vw"
          className="w-10 h-10 bg-second rounded-full p-1"
        />
        <div className="border-t border-2 border-(--color-secondary) flex-1" />
      </div>
      <div className="px-4 py-2 items-center justify-center">
        <p className="mx-auto max-w-5xl text-xs text-vibe text-center">
          Nexus is a fan-made, unofficial project and is not affiliated with,
          endorsed by, or sponsored by{" "}
          <a
            href="https://www.marvel.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold hover:underline"
          >
            Marvel Studios
          </a>
          ,{" "}
          <a
            href="https://thewaltdisneycompany.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold hover:underline"
          >
            The Walt Disney Company
          </a>
          , or any other rights holders. All characters, titles, trademarks, and
          related intellectual property belong to their respective owners.
        </p>

        <div className="flex flex-col items-center justify-center gap-2 mt-4">
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="The Movie Database"
          >
            <Image
              src="/tmdb_logo.svg"
              alt="The Movie Database"
              width={0}
              height={0}
              sizes="100vw"
              className="w-12 h-auto"
            />
          </a>
          <p className="mx-auto max-w-5xl text-xs text-vibe text-center">
            This website uses the <strong>TMDB API</strong> but is not endorsed
            or certified by <strong>TMDB</strong>
          </p>
        </div>
        <div className="w-full flex justify-center mt-2">
          <div className="w-fit">
            <CircledLink
              href="/heroFund"
              onClick={() => {
                if (pathname !== "/heroFund") setIsLoading(true);
              }}
            >
              <p className="font-bold text-normal text-base">Support Us</p>
            </CircledLink>
          </div>
        </div>
        <p className="mx-auto max-w-5xl text-xs text-vibe opacity-60 text-center mt-2">
          © 2025 - {new Date().getFullYear()} Nexus. Built by a marvel fan, for
          the community.
        </p>
      </div>
    </footer>
  );
}
