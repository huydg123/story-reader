"use client";

import { useEffect, useState } from "react";
import {
  loadComments,
  loadUser,
  saveComments,
  type StoryComment,
  type StoryCommentReply,
  type UserAccount,
} from "@/lib/storage";
import { AuthModal } from "@/components/AuthModal";

interface CommentsSectionProps {
  slug: string;
  chapterNumber?: number;
  variant?: "default" | "reader";
}

export function CommentsSection({
  slug,
  chapterNumber,
  variant = "default",
}: CommentsSectionProps) {
  const [comments, setComments] = useState<StoryComment[]>([]);
  const [user, setUser] = useState<UserAccount | null>(null);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [authModal, setAuthModal] = useState<{
    open: boolean;
    mode: "login" | "register";
  }>({ open: false, mode: "login" });

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setComments(loadComments(slug));
      setUser(loadUser());
    });
    const onAuth = () => setUser(loadUser());
    window.addEventListener("goctruyen:auth", onAuth);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("goctruyen:auth", onAuth);
    };
  }, [slug]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setAuthModal({ open: true, mode: "login" });
      return;
    }
    setError("");
    const cleanText = text.trim();
    if (cleanText.length < 2) {
      setError("Vui lòng nhập nội dung bình luận.");
      return;
    }

    const newComment: StoryComment = {
      id: `c-${Date.now()}`,
      author: user.username,
      content: cleanText,
      createdAt: "Vừa xong",
      likes: 0,
      liked: false,
      isOwn: true,
      chapterNumber,
      replies: [],
    };

    const next = [newComment, ...comments];
    setComments(next);
    saveComments(slug, next);
    setText("");
  };

  const handleReplySubmit = (e: React.FormEvent, parentId: string) => {
    e.preventDefault();
    if (!user) {
      setAuthModal({ open: true, mode: "login" });
      return;
    }
    const cleanReply = replyText.trim();
    if (cleanReply.length < 2) return;

    const newReply: StoryCommentReply = {
      id: `r-${Date.now()}`,
      author: user.username,
      content: cleanReply,
      createdAt: "Vừa xong",
      likes: 0,
      liked: false,
      isOwn: true,
    };

    const next = comments.map((c) =>
      c.id === parentId
        ? { ...c, replies: [...(c.replies ?? []), newReply] }
        : c
    );
    setComments(next);
    saveComments(slug, next);
    setReplyText("");
    setReplyingTo(null);
  };

  const handleLike = (id: string) => {
    const next = comments.map((c) => {
      if (c.id !== id) return c;
      const liked = !c.liked;
      return {
        ...c,
        liked,
        likes: liked ? c.likes + 1 : Math.max(0, c.likes - 1),
      };
    });
    setComments(next);
    saveComments(slug, next);
  };

  const handleLikeReply = (parentId: string, replyId: string) => {
    const next = comments.map((c) => {
      if (c.id !== parentId) return c;
      return {
        ...c,
        replies: (c.replies ?? []).map((r) => {
          if (r.id !== replyId) return r;
          const liked = !r.liked;
          return {
            ...r,
            liked,
            likes: liked ? r.likes + 1 : Math.max(0, r.likes - 1),
          };
        }),
      };
    });
    setComments(next);
    saveComments(slug, next);
  };

  const handleDelete = (id: string) => {
    const next = comments.filter((c) => c.id !== id);
    setComments(next);
    saveComments(slug, next);
  };

  const handleDeleteReply = (parentId: string, replyId: string) => {
    const next = comments.map((c) =>
      c.id === parentId
        ? {
            ...c,
            replies: (c.replies ?? []).filter((r) => r.id !== replyId),
          }
        : c
    );
    setComments(next);
    saveComments(slug, next);
  };

  const openReplyBox = (commentId: string) => {
    if (!user) {
      setAuthModal({ open: true, mode: "login" });
      return;
    }
    setReplyingTo((prev) => (prev === commentId ? null : commentId));
    setReplyText("");
  };

  const cardClass =
    variant === "reader"
      ? "bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10"
      : "bg-[var(--bg-surface)] border border-[var(--border-warm)]";

  return (
    <>
      <section
        aria-labelledby="comments-heading"
        className={`rounded-xl p-5 sm:p-6 space-y-5 ${cardClass}`}
      >
        <div className="flex items-center justify-between">
          <h2 id="comments-heading" className="font-sans text-lg font-bold">
            Bình luận ({comments.length})
          </h2>
          {chapterNumber && (
            <span className="text-xs opacity-70">
              Đang ở Chương {chapterNumber}
            </span>
          )}
        </div>

        {/* Login gate or Comment Form */}
        {!user ? (
          <div className="rounded-lg border border-dashed border-[var(--border-warm)] bg-[var(--bg-paper)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-[var(--text-muted)]">
              Bạn cần <strong className="text-[var(--text-main)]">đăng nhập</strong> để viết bình luận hoặc trả lời người khác.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setAuthModal({ open: true, mode: "login" })}
                className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                Đăng nhập
              </button>
              <button
                type="button"
                onClick={() => setAuthModal({ open: true, mode: "register" })}
                className="px-3.5 py-2 rounded-lg border border-[var(--border-warm)] bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[var(--bg-subtle)] text-xs sm:text-sm font-medium transition-colors"
              >
                Đăng ký
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label htmlFor={`comment-input-${slug}`} className="sr-only">
                Viết bình luận
              </label>
              <textarea
                id={`comment-input-${slug}`}
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={`Bình luận với tên ${user.username}...`}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[var(--bg-paper)] border border-[var(--border-warm)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none resize-y"
              />
            </div>

            {error && (
              <p className="text-xs text-red-500 font-medium">{error}</p>
            )}

            <div className="flex items-center justify-between">
              <span className="text-xs opacity-65">
                Đang đăng nhập: <strong>{user.username}</strong>
              </span>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-semibold transition-colors"
              >
                Gửi bình luận
              </button>
            </div>
          </form>
        )}

        {/* Comment List */}
        <div className="space-y-4 pt-2 border-t border-black/10 dark:border-white/10">
          {comments.length === 0 ? (
            <p className="text-sm opacity-70 py-2">
              Chưa có bình luận nào. Hãy là người đầu tiên nhận xét nhé!
            </p>
          ) : (
            comments.map((comment) => (
              <div
                key={comment.id}
                className="py-2.5 border-b last:border-b-0 border-black/5 dark:border-white/5 space-y-3"
              >
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-[var(--accent)]/15 text-[var(--accent-text)] font-bold text-xs flex items-center justify-center shrink-0 uppercase">
                    {comment.author.charAt(0)}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold">
                        {comment.author}
                      </span>
                      {comment.chapterNumber && (
                        <span className="px-1.5 py-0.5 rounded bg-[var(--accent)]/10 text-[var(--accent-text)] text-[10px] font-semibold">
                          Chương {comment.chapterNumber}
                        </span>
                      )}
                      <span className="text-xs opacity-60">
                        {comment.createdAt}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed opacity-90 whitespace-pre-line">
                      {comment.content}
                    </p>

                    <div className="flex items-center gap-4 pt-1 text-xs">
                      <button
                        type="button"
                        onClick={() => handleLike(comment.id)}
                        className={`inline-flex items-center gap-1 font-medium transition-colors ${
                          comment.liked
                            ? "text-[var(--accent-text)]"
                            : "opacity-65 hover:opacity-100"
                        }`}
                      >
                        <span>👍</span>
                        <span>Thích ({comment.likes})</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => openReplyBox(comment.id)}
                        className="font-medium opacity-75 hover:opacity-100 hover:text-[var(--accent-text)] transition-colors"
                      >
                        Trả lời
                      </button>

                      {comment.isOwn && (
                        <button
                          type="button"
                          onClick={() => handleDelete(comment.id)}
                          className="text-red-500 hover:underline font-medium"
                        >
                          Xóa
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Inline Reply Form */}
                {replyingTo === comment.id && user && (
                  <form
                    onSubmit={(e) => handleReplySubmit(e, comment.id)}
                    className="ml-11 space-y-2"
                  >
                    <textarea
                      rows={2}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={`Trả lời ${comment.author}...`}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[var(--bg-paper)] border border-[var(--border-warm)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none resize-y"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-semibold transition-colors"
                      >
                        Gửi trả lời
                      </button>
                      <button
                        type="button"
                        onClick={() => setReplyingTo(null)}
                        className="px-3 py-1.5 rounded-lg text-xs opacity-70 hover:opacity-100"
                      >
                        Hủy
                      </button>
                    </div>
                  </form>
                )}

                {/* Nested Replies */}
                {comment.replies && comment.replies.length > 0 && (
                  <div className="ml-8 sm:ml-11 pl-3.5 border-l-2 border-[var(--border-warm)] space-y-2.5">
                    {comment.replies.map((reply) => (
                      <div key={reply.id} className="flex gap-2.5">
                        <div className="w-6 h-6 rounded-full bg-[var(--bg-subtle)] text-[var(--text-main)] font-bold text-[10px] flex items-center justify-center shrink-0 uppercase">
                          {reply.author.charAt(0)}
                        </div>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold">
                              {reply.author}
                            </span>
                            <span className="text-[11px] opacity-60">
                              {reply.createdAt}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm leading-relaxed opacity-90 whitespace-pre-line">
                            {reply.content}
                          </p>
                          <div className="flex items-center gap-3 pt-0.5 text-[11px]">
                            <button
                              type="button"
                              onClick={() =>
                                handleLikeReply(comment.id, reply.id)
                              }
                              className={`font-medium transition-colors ${
                                reply.liked
                                  ? "text-[var(--accent-text)]"
                                  : "opacity-65 hover:opacity-100"
                              }`}
                            >
                              👍 Thích ({reply.likes})
                            </button>
                            {reply.isOwn && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleDeleteReply(comment.id, reply.id)
                                }
                                className="text-red-500 hover:underline font-medium"
                              >
                                Xóa
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </section>

      <AuthModal
        key={`comment-auth-${authModal.open}-${authModal.mode}`}
        open={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
      />
    </>
  );
}
