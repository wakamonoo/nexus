import { LoaderContext } from "@/context/loaderContext";
import { SocketContext } from "@/context/socketContext";
import { UserContext } from "@/context/userContext";
import { useContext, useEffect, useRef } from "react";
import { FaEye, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";

const APP_ENV = process.env.NEXT_PUBLIC_APP_ENV;

let BASE_URL;

if (APP_ENV === "production") {
  BASE_URL = "https://nexus-po8x.onrender.com";
} else if (APP_ENV === "staging") {
  BASE_URL = "https://nexus-test-xxhl.onrender.com";
} else {
  BASE_URL = "http://localhost:4000";
}

export default function PingOptions({ pingId, setSelectedPing }) {
  const { user } = useContext(UserContext);
  const { startActionLoading, finishActionLoading } =
    useContext(LoaderContext);
  const { setPings } = useContext(SocketContext);
  const requestInFlight = useRef(new Set());

  const handleDeletePing = async (pingId) => {
    const actionId = `delete-ping:${pingId}:${user?.uid}`;
    if (requestInFlight.current.has(actionId)) return;
    if (!startActionLoading(actionId, "Deleting notification...")) return;
    requestInFlight.current.add(actionId);
    setSelectedPing(null);

    try {
      await fetch(`${BASE_URL}/api/pings/deletePing/${pingId}`, {
        method: "DELETE",
        body: JSON.stringify({
          userId: user?.uid,
        }),
      });

      setPings((prev) => prev.filter((p) => p.pingId !== pingId));

      Swal.fire({
        toast: true,
        position: "bottom-start",
        title: "Ping have been deleted!",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
        background: "var(--color-secondary)",
        iconColor: "var(--color-hulk)",
        customClass: {
          popup:
            "!w-full !max-w-xs !inline-flex !items-center !justify-center !border !border-(--color-panel) !text-normal !rounded-lg !shadow-lg !px-4 !py-2",
          title: "!text-base !font-semibold !text-(--color-text) !leading-4.5",
        },
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        toast: true,
        position: "bottom-start",
        title: "Failed deleting ping!",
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
      requestInFlight.current.delete(actionId);
      finishActionLoading(actionId);
    }
  };

  const handleReadPing = async (ping) => {
    const actionId = `read-ping:${pingId}:${user?.uid}`;
    if (requestInFlight.current.has(actionId)) return;
    if (!startActionLoading(actionId, "Marking notification as read...")) return;
    requestInFlight.current.add(actionId);
    setSelectedPing(null);

    try {
      await fetch(`${BASE_URL}/api/pings/isReadPatch/${pingId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ isRead: true }),
      });

      setPings((prev) =>
        prev.map((p) => (p.pingId === pingId ? { ...p, isRead: true } : p)),
      );

      Swal.fire({
        toast: true,
        position: "bottom-start",
        title: "Ping have been marked as read!",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
        background: "var(--color-secondary)",
        iconColor: "var(--color-hulk)",
        customClass: {
          popup:
            "!w-full !max-w-xs !inline-flex !items-center !justify-center !border !border-(--color-panel) !text-normal !rounded-lg !shadow-lg !px-4 !py-2",
          title: "!text-base !font-semibold !text-(--color-text) !leading-4.5",
        },
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        toast: true,
        position: "bottom-start",
        title: "Failed marking ping as read!",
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
      requestInFlight.current.delete(actionId);
      finishActionLoading(actionId);
    }
  };
  return (
    <div className="flex flex-col absolute top-10 right-0 w-60 border border-panel bg-second shadow-2xl rounded p-2 z-150">
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleDeletePing(pingId);
        }}
        className="flex w-full items-center gap-2 hover:bg-(--color-panel) active:bg-(--color-panel) p-4 rounded cursor-pointer"
      >
        <FaTrash className="text-xl shrink-0" />
        <p className="text-base font-bold">Delete ping</p>
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleReadPing(pingId);
        }}
        className="flex w-full items-center gap-2 hover:bg-(--color-panel) active:bg-(--color-panel) p-4 rounded cursor-pointer"
      >
        <FaEye className="text-xl shrink-0" />
        <p className="text-base font-bold">Mark as read</p>
      </button>
    </div>
  );
}
