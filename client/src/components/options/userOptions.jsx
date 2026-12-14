import { useContext, useEffect, useRef } from "react";
import Link from "next/link";
import { ScrollContext } from "@/context/scrollContext";
import { PiRankingDuotone } from "react-icons/pi";
import {
  MdAdminPanelSettings,
  MdCheckBox,
  MdLogin,
  MdLogout,
} from "react-icons/md";
import { UserContext } from "@/context/userContext";
import { LoaderContext } from "@/context/loaderContext";
import { usePathname } from "next/navigation";
import { GiNinjaHead } from "react-icons/gi";

export default function UserOptions({ setShowUserOptions, userOptRef }) {
  const { user, setShowSignInModal, adminBtn } = useContext(UserContext);
  const { setIsLoading } = useContext(LoaderContext);
  const pathname = usePathname();
  const optRef = useRef();

  useEffect(() => {
    const handleOutClick = (e) => {
      const btn = userOptRef?.current;
      if (
        optRef.current &&
        !optRef.current.contains(e.target) &&
        btn &&
        !btn.contains(e.target)
      ) {
        setShowUserOptions(false);
      }
    };

    document.addEventListener("mousedown", handleOutClick);
    return () => {
      document.removeEventListener("mousedown", handleOutClick);
    };
  }, [setShowUserOptions]);

  return (
    <div
      ref={optRef}
      onClick={(e) => e.stopPropagation()}
      className="fixed z-150 top-18 right-2 sm:right-4 md:right-8 lg:right-16 bg-second w-60 border border-panel h-fit rounded overflow-hidden"
    >
      <div className="flex flex-col p-4">
        <Link
          href={user ? `/profile/${user.uid}` : "#"}
          onClick={(e) => {
            if (!user) {
              e.preventDefault();
              setShowSignInModal(true);
            } else if (pathname !== `/profile/${user.uid}`) {
              setIsLoading(true);
            }
          }}
          className="flex items-center gap-2 cursor-pointer hover:bg-(--color-panel) active:bg-(--color-panel) p-4 rounded"
        >
          {user ? (
            <>
              <img
                src={user.picture}
                alt={user.name}
                loading="lazy"
                decoding="async"
                className="w-6 h-6 object-cover rounded-full"
              />
              <p className="text-base font-bold text-normal truncate">
                {user.name}
              </p>
            </>
          ) : (
            <>
              <GiNinjaHead className="text-2xl" />
              <p className="text-base font-bold text-normal">Profile</p>
            </>
          )}
        </Link>
        {adminBtn && (
          <Link
            href="/admin"
            onClick={() => {
              if (pathname !== "/admin") setIsLoading(true);
            }}
            className="flex items-center gap-2 cursor-pointer hover:bg-(--color-panel) active:bg-(--color-panel) p-4 rounded"
          >
            <MdAdminPanelSettings className="text-2xl" />
            <p className="text-base font-bold text-normal">Admin</p>
          </Link>
        )}
        <Link
          href={user ? "/portfolio" : "#"}
          onClick={(e) => {
            if (!user) {
              e.preventDefault();
              setShowSignInModal(true);
            } else if (pathname !== "/portfolio") {
              setIsLoading(true);
            }
          }}
          className="flex items-center gap-2 cursor-pointer hover:bg-(--color-panel) active:bg-(--color-panel) p-4 rounded"
        >
          <MdCheckBox className="text-2xl" />
          <p className="text-base font-bold text-normal">Portfolio</p>
        </Link>
        <Link
          href={user ? "/powerboard" : "#"}
          onClick={(e) => {
            if (!user) {
              e.preventDefault();
              setShowSignInModal(true);
            } else if (pathname !== "/powerboard") {
              setIsLoading(true);
            }
          }}
          className="flex items-center gap-2 cursor-pointer hover:bg-(--color-panel) active:bg-(--color-panel) p-4 rounded"
        >
          <PiRankingDuotone className="text-2xl" />
          <p className="text-base font-bold text-normal">Powerboard</p>
        </Link>
        <button
          onClick={() => {
            setShowUserOptions(false);
            setShowSignInModal(true);
          }}
          className="flex items-center gap-2 cursor-pointer hover:bg-(--color-panel) active:bg-(--color-panel) p-4 rounded"
        >
          {user ? (
            <>
              <MdLogout className="text-2xl" />
              <p className="text-base font-bold text-normal">Logout</p>
            </>
          ) : (
            <>
              <MdLogin className="text-2xl" />
              <p className="text-base font-bold text-normal">Login</p>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
