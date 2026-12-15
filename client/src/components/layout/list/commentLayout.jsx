"use client";
import { UserContext } from "@/context/userContext";
import { LoaderContext } from "@/context/loaderContext";
import dayjs from "dayjs";
import Link from "next/link";
import { useContext, useState } from "react";
import { Bs1CircleFill } from "react-icons/bs";
import { FaTrash } from "react-icons/fa";
import ConfirmListCommentDeleteModal from "@/components/modals/confirmListCommentDeleteModal";

export default function CommentLayout({ comment, firstComment, listId }) {
  const { allUsers, user } = useContext(UserContext);
  const { setIsLoading } = useContext(LoaderContext);
  const [showConfirmListCommentDeleteModal, setShowConfirmListCommentDelete] =
    useState(false);

  const commentor = allUsers.find((u) => u.uid === comment.userId);

  return (
    <>
      <div className="flex gap-2 relative">
        <Link
          href={`/profile/${commentor.uid}`}
          onClick={() => setIsLoading(true)}
        >
          <img
            src={commentor?.picture}
            alt={commentor.name}
            loading="lazy"
            decoding="async"
            className="w-12 h-12 object-cover rounded-full cursor-pointer"
          />
        </Link>
        {comment.date === firstComment.date ? (
          <div className="flex absolute top-0 left-8">
            <Bs1CircleFill className="text-xl text-zeus" />
          </div>
        ) : null}
        <div className="flex flex-col w-full">
          <div className="bg-second w-full py-2 px-4 rounded-tr-2xl rounded-br-2xl rounded-bl-2xl">
            <div className="flex justify-between items-start gap-4">
              <div className="flex flex-col">
                <Link
                  href={`/profile/${comment.userId}`}
                  onClick={() => setIsLoading(true)}
                  className="text-base text-normal font-bold cursor-pointer"
                >
                  {commentor.name}
                </Link>
                <p className="text-xs text-vibe">
                  {dayjs(comment.date).fromNow()}
                </p>
              </div>
              {user?.uid === commentor.uid && (
                <div
                  onClick={() => setShowConfirmListCommentDelete(true)}
                  className="top-2 right-2"
                >
                  <FaTrash className="text-xs cursor-pointer" />
                </div>
              )}
            </div>
            {comment.textComment && (
              <p
                className="text-base text-normal py-2 max-w-full whitespace-pre-wrap"
                style={{ overflowWrap: "anywhere" }}
              >
                {comment.textComment}
              </p>
            )}
          </div>
        </div>
      </div>
      {showConfirmListCommentDeleteModal && (
        <ConfirmListCommentDeleteModal
          setShowConfirmListCommentDelete={setShowConfirmListCommentDelete}
          comment={comment}
          listId={listId}
        />
      )}
    </>
  );
}
