"use client";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { LoaderContext } from "./loaderContext";
import { UserContext } from "./userContext";

const APP_ENV = process.env.NEXT_PUBLIC_APP_ENV;

let BASE_URL;

if (APP_ENV === "production") {
  BASE_URL = "https://nexus-po8x.onrender.com";
} else if (APP_ENV === "staging") {
  BASE_URL = "https://nexus-test-xxhl.onrender.com";
} else {
  BASE_URL = "http://localhost:4000";
}

export const MomentContext = createContext();

export const MomentProvider = ({ children }) => {
  const [moments, setMoments] = useState([]);
  const [userMoments, setUserMoments] = useState(null);
  const [titleMoments, setTitleMoments] = useState(null);
  const [momentLoading, setMomentLoading] = useState(true);

  useEffect(() => {
    const momentFetch = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/moments/momentGet`);
        const data = await res.json();
        setMoments(data);
      } catch (err) {
        console.error(err);
      } finally {
        setMomentLoading(false);
      }
    };

    momentFetch();
  }, []);

  const getUserMoments = async (userId) => {
    setMomentLoading(true);
    setUserMoments(null);
    try {
      const res = await fetch(`${BASE_URL}/api/moments/momentGet/user/${userId}`);

      if (!res.ok) {
        throw new Error("failed to fetch moments");
      }

      const data = await res.json();

      setUserMoments(data);
    } catch (err) {
      console.error(err);
      setUserMoments(null);
    } finally {
      setMomentLoading(false);
    }
  };

  const getTitleMoments = async (titleId) => {
    setTitleMoments(null);
    try {
      const res = await fetch(`${BASE_URL}/api/moments/momentGet/title/${titleId}`);

      if (!res.ok) {
        throw new Error("failed to fetch moments");
      }

      const data = await res.json();

      setTitleMoments(data);
    } catch (err) {
      console.error(err);
      setTitleMoments(null);
    }
  };

  return (
    <MomentContext.Provider
      value={{
        moments,
        setMoments,
        getUserMoments,
        getTitleMoments,
        userMoments,
        titleMoments,
        momentLoading,
      }}
    >
      {children}
    </MomentContext.Provider>
  );
};
