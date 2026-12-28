"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Film,
  Grid3X3,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { orvanaInstagram } from "@/data";
import Modal from "@/components/ui/Modal";

type PostItem = (typeof orvanaInstagram.posts)[number];
type ReelItem = (typeof orvanaInstagram.reels)[number];

export default function OrvanaInstagram({ compact }: { compact?: boolean }) {
  const [tab, setTab] = useState<"posts" | "reels">("posts");
  const [activePost, setActivePost] = useState<number | null>(null);
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const posts = orvanaInstagram.posts;
  const reels = orvanaInstagram.reels;
  const currentPost: PostItem | null =
    activePost === null ? null : posts[activePost];

  function movePost(offset: number) {
    setActivePost((prev) =>
      prev === null ? null : (prev + offset + posts.length) % posts.length,
    );
  }

  useEffect(() => {
    if (activePost === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") movePost(1);
      if (e.key === "ArrowLeft") movePost(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activePost]);

  function openPostById(id: string) {
    const idx = posts.findIndex((p) => p.id === id);
    if (idx >= 0) {
      setTab("posts");
      setActivePost(idx);
    }
  }

  function openReel(reel: ReelItem) {
    setMuted(true);
    setPaused(false);
    setActiveReel(reel);
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  return (
    <div
      className={compact ? "ig-showcase ig-compact" : "ig-showcase"}
      aria-label="Orvana Collection Instagram preview"
    >
      <p className="ig-disclaimer">{orvanaInstagram.disclaimer}</p>
      <div className="ig-phone">
        <div className="ig-phone-bar" aria-hidden="true">
          <span className="ig-notch" />
        </div>
        <div className="ig-header">
          <img
            src={orvanaInstagram.logo}
            alt="Orvana Collection logo"
            className="ig-avatar"
          />
          <div className="ig-identity">
            <p className="ig-handle">@{orvanaInstagram.username}</p>
            <p className="ig-bio">{orvanaInstagram.bio}</p>
            <a
              className="ig-follow"
              href={orvanaInstagram.url}
              target="_blank"
              rel="noreferrer"
            >
              Visit Instagram <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className="ig-highlights"
          role="list"
          aria-label="Story highlights"
        >
          {orvanaInstagram.highlights.map((highlight) => {
            const inner = (
              <>
                <span className="ig-ring">
                  <img src={highlight.cover} alt="" />
                </span>
                <span className="ig-hl-label">{highlight.label}</span>
              </>
            );
            return (
              <div key={highlight.label} role="listitem">
                {"postId" in highlight ? (
                  <button
                    type="button"
                    className="ig-highlight"
                    onClick={() => openPostById(highlight.postId)}
                  >
                    {inner}
                  </button>
                ) : (
                  <a
                    className="ig-highlight"
                    href={highlight.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {inner}
                  </a>
                )}
              </div>
            );
          })}
        </div>

        <div className="ig-tabs" role="tablist" aria-label="Instagram tabs">
          <button
            type="button"
            role="tab"
            id="ig-tab-posts"
            aria-selected={tab === "posts"}
            aria-controls="ig-panel-posts"
            onClick={() => setTab("posts")}
          >
            <Grid3X3 size={16} aria-hidden="true" />
            Posts
          </button>
          <button
            type="button"
            role="tab"
            id="ig-tab-reels"
            aria-selected={tab === "reels"}
            aria-controls="ig-panel-reels"
            onClick={() => setTab("reels")}
          >
            <Film size={16} aria-hidden="true" />
            Reels
          </button>
        </div>

        {tab === "posts" ? (
          <div
            id="ig-panel-posts"
            role="tabpanel"
            aria-labelledby="ig-tab-posts"
            className="ig-grid"
          >
            {posts.map((post, i) => (
              <button
                key={post.id}
                type="button"
                className="ig-tile"
                aria-label={"Open post: " + post.title}
                onClick={() => setActivePost(i)}
              >
                {post.id === "sample-sale" ? (
                  <span
                    className="ig-crop-bg"
                    aria-hidden="true"
                    style={{ backgroundImage: `url("${post.image}")` }}
                  />
                ) : (
                  <img src={post.image} alt={post.alt} loading="lazy" />
                )}
              </button>
            ))}
          </div>
        ) : (
          <div
            id="ig-panel-reels"
            role="tabpanel"
            aria-labelledby="ig-tab-reels"
            className="ig-grid ig-grid-reels"
          >
            {reels.map((reel) => (
              <button
                key={reel.id}
                type="button"
                className="ig-tile ig-tile-reel"
                aria-label={"Play Reel: " + reel.title}
                onClick={() => openReel(reel)}
              >
                <img src={reel.poster} alt={reel.alt} loading="lazy" />
                <span className="ig-play-badge" aria-hidden="true">
                  <Play size={16} />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      <Modal
        title={
          currentPost
            ? `@${orvanaInstagram.username} · ${currentPost.title}`
            : "Orvana post"
        }
        open={currentPost !== null}
        onClose={() => setActivePost(null)}
        maxWidth="max-w-2xl"
      >
        {currentPost && activePost !== null && (
          <div
            className="ig-post-modal"
            onTouchStart={(e) => {
              const pt = e.touches[0];
              touch.current =
                e.touches.length === 1
                  ? { x: pt.clientX, y: pt.clientY }
                  : null;
            }}
            onTouchCancel={() => {
              touch.current = null;
            }}
            onTouchEnd={(e) => {
              const start = touch.current;
              touch.current = null;
              if (!start) return;
              const dx = e.changedTouches[0].clientX - start.x;
              const dy = e.changedTouches[0].clientY - start.y;
              if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5)
                movePost(dx < 0 ? 1 : -1);
            }}
          >
            <div className="ig-modal-media">
              <img src={currentPost.image} alt={currentPost.alt} />
            </div>
            <div className="ig-modal-meta">
              <div className="ig-modal-head">
                <img src={orvanaInstagram.logo} alt="" />
                <strong>@{orvanaInstagram.username}</strong>
                <span className="micro">
                  {activePost + 1} / {posts.length}
                </span>
              </div>
              {"caption" in currentPost && currentPost.caption ? (
                <p className="ig-caption">{currentPost.caption}</p>
              ) : (
                <p className="ig-caption-note">{currentPost.title}</p>
              )}
              <div className="ig-modal-actions">
                <button
                  type="button"
                  className="secondary"
                  onClick={() => movePost(-1)}
                  aria-label="Previous post"
                >
                  <ArrowLeft size={16} aria-hidden="true" /> Previous
                </button>
                <button
                  type="button"
                  className="secondary"
                  onClick={() => movePost(1)}
                  aria-label="Next post"
                >
                  Next <ArrowRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="secondary ig-close-btn"
                  onClick={() => setActivePost(null)}
                >
                  <X size={16} aria-hidden="true" /> Close
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        title={
          activeReel
            ? `@${orvanaInstagram.username} · ${activeReel.title}`
            : "Orvana Reel"
        }
        open={activeReel !== null}
        onClose={() => setActiveReel(null)}
        maxWidth="max-w-md"
      >
        {activeReel && (
          <div className="ig-reel-modal">
            <div className="ig-reel-stage">
              <video
                ref={videoRef}
                src={activeReel.video}
                poster={activeReel.poster}
                autoPlay
                loop
                muted
                playsInline
                aria-label={activeReel.alt}
                onClick={togglePlay}
              />
              <button
                type="button"
                className="ig-reel-tap"
                onClick={togglePlay}
                aria-label={paused ? "Play Reel" : "Pause Reel"}
              >
                {paused && (
                  <span className="ig-reel-paused">
                    <Play size={26} aria-hidden="true" />
                  </span>
                )}
              </button>
              <button
                type="button"
                className="ig-reel-mute"
                onClick={toggleMute}
                aria-label={muted ? "Unmute Reel" : "Mute Reel"}
                aria-pressed={!muted}
              >
                {muted ? (
                  <VolumeX size={18} aria-hidden="true" />
                ) : (
                  <Volume2 size={18} aria-hidden="true" />
                )}
              </button>
            </div>
            <p className="ig-reel-caption">
              <strong>@{orvanaInstagram.username}</strong> {activeReel.title} ·{" "}
              {paused ? "Paused" : "Tap video to pause"}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
