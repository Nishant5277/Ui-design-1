import React, { useState } from 'react';
import {
  MoreHorizontal,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Pencil,
  X,
  Play,
} from 'lucide-react';
import { RegainLogo, Avatar, ThemeTriggerButton } from '../components/Icons';
import {
  MoleculeVideoThumbnail,
  WhiteboardIllustration,
} from '../components/StudyMedia';
import { formatMinutesCompact } from '../data/initialData';

export default function WorldScreen({
  user,
  friends,
  posts,
  subjects,
  onToggleLike,
  onToggleSave,
  onAddComment,
  onCreatePost,
  onOpenProfile,
  onShowToast,
  bgHex,
  onOpenThemeModal,
}) {
  const [activeTab, setActiveTab] = useState('For You');
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [commentPostId, setCommentPostId] = useState(null);
  const [commentDraft, setCommentDraft] = useState('');
  const [videoPost, setVideoPost] = useState(null);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [postDraft, setPostDraft] = useState('');
  const [postSubject, setPostSubject] = useState('Physics');

  const visiblePosts =
    activeTab === 'Following'
      ? posts.filter((p) => p.following || p.authorId === user.id)
      : posts;

  const commentPost = posts.find((p) => p.id === commentPostId);

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!commentDraft.trim() || !commentPost) return;
    onAddComment(commentPost.id, commentDraft.trim());
    setCommentDraft('');
  };

  const handleSubmitPost = (e) => {
    e.preventDefault();
    if (!postDraft.trim()) return;
    onCreatePost({
      text: postDraft.trim(),
      subject: postSubject,
    });
    setPostDraft('');
    setShowCreatePost(false);
  };

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden">
      <div className="scroll-area" style={{ padding: '18px 20px 94px' }}>
        {/* Header */}
        <header className="flex items-center justify-between" style={{ marginBottom: 20 }}>
          <RegainLogo size={32} />
          <div className="flex items-center gap-2">
            <ThemeTriggerButton bgHex={bgHex} onClick={onOpenThemeModal} />
            <Avatar
              src={user.avatar}
              name={user.name}
              size={38}
              ringColor="var(--bg-cream-deep)"
              onClick={onOpenProfile}
            />
          </div>
        </header>

        {/* World Title */}
        <section style={{ marginBottom: 14 }}>
          <div className="flex items-center gap-2" style={{ marginBottom: 7 }}>
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '9999px',
                backgroundColor: '#67C992',
              }}
            />
            <span className="tracking-label" style={{ color: 'var(--ink-500)' }}>
              12,480 STUDYING RIGHT NOW
            </span>
          </div>
          <h1
            className="font-serif-display"
            style={{
              fontSize: 34,
              fontWeight: 500,
              letterSpacing: '-0.02em',
              margin: 0,
              color: 'var(--ink-900)',
            }}
          >
            World
          </h1>
        </section>

        {/* Feed Tabs */}
        <div
          className="flex items-center gap-6"
          style={{
            borderBottom: '1px solid var(--border-subtle)',
            marginBottom: 20,
          }}
        >
          {['For You', 'Following'].map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="btn-press border-none bg-transparent"
                style={{
                  padding: '10px 0',
                  fontSize: 14,
                  fontWeight: active ? 600 : 500,
                  color: active ? 'var(--ink-900)' : 'var(--ink-400)',
                  borderBottom: active ? '2px solid var(--accent-active-text)' : '2px solid transparent',
                  marginBottom: -1,
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Studying Now Strip */}
        <section style={{ marginBottom: 22 }}>
          <div className="flex items-baseline justify-between" style={{ marginBottom: 12 }}>
            <h2
              className="font-serif-display"
              style={{ fontSize: 19, fontWeight: 500, margin: 0, color: 'var(--ink-900)' }}
            >
              Studying now
            </h2>
            <span className="tracking-label" style={{ color: 'var(--ink-500)', fontSize: 10 }}>
              {friends.length} FRIENDS
            </span>
          </div>

          <div
            className="flex gap-4 overflow-x-auto no-scrollbar"
            style={{ margin: '0 -20px', padding: '2px 20px' }}
          >
            {friends.map((friend) => (
              <button
                key={friend.id}
                onClick={() => setSelectedFriend(friend)}
                className="btn-press shrink-0 flex flex-col items-center gap-1.5 border-none bg-transparent"
                style={{ padding: 0 }}
              >
                <Avatar
                  src={friend.avatar}
                  name={friend.name}
                  size={56}
                  ringColor={friend.status === 'studying' ? '#4EAD7D' : 'var(--border-strong)'}
                />
                <span style={{ fontSize: 11.5, color: 'var(--ink-700)', fontWeight: 500 }}>
                  {friend.firstName}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Posts Feed */}
        <div className="flex flex-col gap-4">
          {visiblePosts.map((post) => (
            <article
              key={post.id}
              className="card-surface rounded-3xl"
              style={{ padding: '18px' }}
            >
              {/* Post Header */}
              <div
                className="flex items-center justify-between"
                style={{ marginBottom: 12 }}
              >
                <div className="flex items-center gap-3">
                  <Avatar src={post.avatar} name={post.authorName} size={38} />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-900)' }}>
                      {post.authorName}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-500)', marginTop: 1 }}>
                      {post.timeAgo} · {post.subject}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => onShowToast(`Post options for ${post.authorName}`)}
                  aria-label="Post options"
                  className="btn-press border-none bg-transparent"
                  style={{ color: 'var(--ink-400)', padding: 4 }}
                >
                  <MoreHorizontal size={18} />
                </button>
              </div>

              {/* Post Copy */}
              <p
                style={{
                  fontSize: 14,
                  lineHeight: 1.5,
                  color: 'var(--ink-700)',
                  margin: '0 0 14px 0',
                }}
              >
                {post.text}
              </p>

              {/* Media Variants */}
              {post.mediaType === 'image' && post.image && (
                <div
                  className="overflow-hidden"
                  style={{ borderRadius: 16, marginBottom: 14 }}
                >
                  <img
                    src={post.image}
                    alt="Study post"
                    style={{ width: '100%', display: 'block', maxHeight: 220, objectFit: 'cover' }}
                  />
                </div>
              )}

              {post.mediaType === 'video' && (
                <div style={{ marginBottom: 14 }}>
                  <MoleculeVideoThumbnail
                    duration={post.videoDuration}
                    onPlay={() => setVideoPost(post)}
                  />
                  <div
                    onClick={() => setVideoPost(post)}
                    className="btn-press flex items-center gap-3"
                    style={{ padding: '10px 4px 2px' }}
                  >
                    <div
                      className="flex items-center justify-center shrink-0"
                      style={{
                        width: 28,
                        height: 20,
                        borderRadius: 6,
                        backgroundColor: '#E52D27',
                        color: '#FFFFFF',
                      }}
                    >
                      <Play size={11} fill="#FFFFFF" color="#FFFFFF" />
                    </div>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink-900)' }}>
                        {post.videoTitle}
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--ink-500)' }}>
                        {post.videoChannel}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {post.mediaType === 'streak' && post.streakData && (
                <div
                  className="grid grid-cols-3"
                  style={{
                    backgroundColor: 'var(--surface-chip)',
                    borderRadius: 16,
                    padding: '16px 10px',
                    marginBottom: 14,
                  }}
                >
                  <div className="text-center">
                    <div
                      className="font-serif-display"
                      style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink-900)' }}
                    >
                      {post.streakData.days}
                    </div>
                    <div
                      className="tracking-label"
                      style={{ fontSize: 8.5, color: 'var(--ink-500)', marginTop: 4 }}
                    >
                      DAY STREAK
                    </div>
                  </div>
                  <div
                    className="text-center"
                    style={{
                      borderLeft: '1px solid var(--border-subtle)',
                      borderRight: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div
                      className="font-serif-display"
                      style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink-900)' }}
                    >
                      {post.streakData.yesterday}
                    </div>
                    <div
                      className="tracking-label"
                      style={{ fontSize: 8.5, color: 'var(--ink-500)', marginTop: 4 }}
                    >
                      YESTERDAY
                    </div>
                  </div>
                  <div className="text-center">
                    <div
                      className="font-serif-display"
                      style={{ fontSize: 21, fontWeight: 600, color: 'var(--ink-900)' }}
                    >
                      {post.streakData.topSubject}
                    </div>
                    <div
                      className="tracking-label"
                      style={{ fontSize: 8.5, color: 'var(--ink-500)', marginTop: 4 }}
                    >
                      TOP SUBJECT
                    </div>
                  </div>
                </div>
              )}

              {post.mediaType === 'whiteboard' && (
                <div style={{ marginBottom: 14 }}>
                  <WhiteboardIllustration />
                </div>
              )}

              {/* Divider */}
              <div
                style={{
                  height: 1,
                  backgroundColor: 'var(--border-subtle)',
                  marginBottom: 12,
                }}
              />

              {/* Action Bar */}
              <div className="flex items-center justify-between" style={{ color: 'var(--ink-500)' }}>
                <div className="flex items-center gap-5">
                  <button
                    onClick={() => onToggleLike(post.id)}
                    className="btn-press flex items-center gap-1.5 border-none bg-transparent"
                    style={{
                      color: post.liked ? '#C84B3C' : 'var(--ink-500)',
                      fontSize: 13,
                      fontWeight: 500,
                      padding: 0,
                    }}
                  >
                    <Heart
                      size={17}
                      fill={post.liked ? '#C84B3C' : 'none'}
                      color={post.liked ? '#C84B3C' : 'var(--ink-500)'}
                    />
                    {post.likes}
                  </button>

                  <button
                    onClick={() => setCommentPostId(post.id)}
                    className="btn-press flex items-center gap-1.5 border-none bg-transparent"
                    style={{ color: 'var(--ink-500)', fontSize: 13, fontWeight: 500, padding: 0 }}
                  >
                    <MessageCircle size={17} />
                    {post.commentCount}
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(`https://regain.study/post/${post.id}`);
                      onShowToast(`Shared ${post.authorName}'s post link`);
                    }}
                    className="btn-press flex items-center gap-1.5 border-none bg-transparent"
                    style={{ color: 'var(--ink-500)', fontSize: 13, fontWeight: 500, padding: 0 }}
                  >
                    <Send size={16} />
                    Share
                  </button>
                </div>

                <button
                  onClick={() => {
                    onToggleSave(post.id);
                    onShowToast(post.saved ? 'Removed from saved' : 'Saved post to bookmarks');
                  }}
                  aria-label="Bookmark post"
                  className="btn-press border-none bg-transparent"
                  style={{ color: post.saved ? 'var(--accent-active-text)' : 'var(--ink-500)', padding: 2 }}
                >
                  <Bookmark
                    size={17}
                    fill={post.saved ? 'var(--accent-active-text)' : 'none'}
                    color={post.saved ? 'var(--accent-active-text)' : 'var(--ink-500)'}
                  />
                </button>
              </div>
            </article>
          ))}
        </div>

        <p
          className="tracking-label text-center"
          style={{ color: 'var(--ink-400)', margin: '28px 0 8px' }}
        >
          YOU’RE ALL CAUGHT UP
        </p>
      </div>

      {/* Floating Create Post Button */}
      <div
        className="absolute flex justify-center"
        style={{ left: 0, right: 0, bottom: 16, pointerEvents: 'none', zIndex: 20 }}
      >
        <button
          onClick={() => setShowCreatePost(true)}
          className="btn-press inline-flex items-center gap-2"
          style={{
            pointerEvents: 'auto',
            backgroundColor: 'var(--accent-primary)',
            color: '#FFFFFF',
            padding: '13px 22px',
            borderRadius: 16,
            fontSize: 11.5,
            fontWeight: 600,
            letterSpacing: '0.13em',
            border: '2.5px solid var(--bg-cream)',
            boxShadow: '0 10px 26px rgba(20, 39, 29, 0.28)',
          }}
        >
          <Pencil size={14} />
          CREATE POST
        </button>
      </div>

      {/* Friend Studying Popover */}
      {selectedFriend && (
        <div
          className="absolute inset-0 flex items-end"
          style={{ backgroundColor: 'rgba(18, 35, 27, 0.45)', zIndex: 40 }}
          onClick={() => setSelectedFriend(null)}
        >
          <div
            className="w-full animate-slide-up"
            style={{
              backgroundColor: 'var(--bg-cream)',
              color: 'var(--ink-900)',
              borderTopLeftRadius: 28,
              borderTopRightRadius: 28,
              padding: '20px 22px 26px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between" style={{ marginBottom: 14 }}>
              <div className="flex items-center gap-3.5">
                <Avatar
                  src={selectedFriend.avatar}
                  name={selectedFriend.name}
                  size={52}
                  status={selectedFriend.status}
                />
                <div>
                  <h3 className="font-serif-display" style={{ fontSize: 21, margin: 0 }}>
                    {selectedFriend.name}
                  </h3>
                  <p style={{ fontSize: 13, color: '#4EAD7D', margin: '3px 0 0 0' }}>
                    {selectedFriend.status === 'studying'
                      ? `Studying ${selectedFriend.subjectName} · ${formatMinutesCompact(
                          selectedFriend.focusedMinutes
                        )} focused`
                      : 'Currently offline'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedFriend(null)}
                className="btn-press flex items-center justify-center border-none"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '9999px',
                  backgroundColor: 'var(--bg-cream-deep)',
                  color: 'var(--ink-900)',
                }}
              >
                <X size={17} />
              </button>
            </div>
            <button
              onClick={() => {
                onShowToast(`Sent study wave to ${selectedFriend.firstName} 👋`);
                setSelectedFriend(null);
              }}
              className="btn-press w-full border-none"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: '#FFFFFF',
                padding: '13px',
                borderRadius: 9999,
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              Send Study Wave 👋
            </button>
          </div>
        </div>
      )}

      {/* Comments Drawer */}
      {commentPost && (
        <div
          className="absolute inset-0 flex items-end"
          style={{ backgroundColor: 'rgba(18, 35, 27, 0.45)', zIndex: 40 }}
          onClick={() => setCommentPostId(null)}
        >
          <div
            className="w-full animate-slide-up"
            style={{
              backgroundColor: 'var(--bg-cream)',
              color: 'var(--ink-900)',
              borderTopLeftRadius: 28,
              borderTopRightRadius: 28,
              padding: '20px 22px 24px',
              maxHeight: '72%',
              display: 'flex',
              flexDirection: 'column',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between" style={{ marginBottom: 14 }}>
              <h3 className="font-serif-display" style={{ fontSize: 20, margin: 0 }}>
                Comments ({commentPost.commentCount})
              </h3>
              <button
                onClick={() => setCommentPostId(null)}
                className="btn-press flex items-center justify-center border-none"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '9999px',
                  backgroundColor: 'var(--bg-cream-deep)',
                  color: 'var(--ink-900)',
                }}
              >
                <X size={17} />
              </button>
            </div>

            <div className="scroll-area flex flex-col gap-2.5" style={{ marginBottom: 14 }}>
              {commentPost.comments.map((c) => (
                <div
                  key={c.id}
                  className="card-surface rounded-2xl"
                  style={{ padding: '11px 14px' }}
                >
                  <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 3 }}>
                    {c.author}
                  </div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink-700)' }}>{c.text}</div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmitComment} className="flex gap-2">
              <input
                type="text"
                value={commentDraft}
                onChange={(e) => setCommentDraft(e.target.value)}
                placeholder="Write an encouraging comment..."
                className="flex-1 outline-none"
                style={{
                  backgroundColor: 'var(--surface-white)',
                  color: 'var(--ink-900)',
                  border: '1px solid var(--border-strong)',
                  borderRadius: 9999,
                  padding: '11px 16px',
                  fontSize: 13.5,
                }}
              />
              <button
                type="submit"
                className="btn-press border-none"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: '#FFFFFF',
                  borderRadius: 9999,
                  padding: '0 18px',
                  fontSize: 13.5,
                  fontWeight: 600,
                }}
              >
                Post
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Video Player Preview Modal */}
      {videoPost && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(12, 22, 17, 0.85)', padding: 20, zIndex: 50 }}
          onClick={() => setVideoPost(null)}
        >
          <div
            className="w-full card-surface rounded-3xl overflow-hidden animate-slide-up"
            style={{ backgroundColor: '#162B21', color: '#FFFFFF' }}
            onClick={(e) => e.stopPropagation()}
          >
            <MoleculeVideoThumbnail duration={videoPost.videoDuration} onPlay={() => {}} />
            <div style={{ padding: '16px 18px' }}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{videoPost.videoTitle}</div>
                  <div style={{ fontSize: 12, color: '#96E0BA', marginTop: 3 }}>
                    {videoPost.videoChannel} · Playing preview
                  </div>
                </div>
                <button
                  onClick={() => setVideoPost(null)}
                  className="btn-press flex items-center justify-center border-none"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(255,255,255,0.14)',
                    color: '#FFFFFF',
                  }}
                >
                  <X size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Post Modal */}
      {showCreatePost && (
        <div
          className="absolute inset-0 flex items-end"
          style={{ backgroundColor: 'rgba(18, 35, 27, 0.48)', zIndex: 40 }}
          onClick={() => setShowCreatePost(false)}
        >
          <form
            onSubmit={handleSubmitPost}
            className="w-full animate-slide-up"
            style={{
              backgroundColor: 'var(--bg-cream)',
              color: 'var(--ink-900)',
              borderTopLeftRadius: 28,
              borderTopRightRadius: 28,
              padding: '20px 22px 26px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between" style={{ marginBottom: 14 }}>
              <div>
                <p className="tracking-label" style={{ color: 'var(--ink-500)', margin: '0 0 4px 0' }}>
                  SHARE WITH WORLD
                </p>
                <h3 className="font-serif-display" style={{ fontSize: 22, margin: 0 }}>
                  Create Study Post
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCreatePost(false)}
                className="btn-press flex items-center justify-center border-none"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '9999px',
                  backgroundColor: 'var(--bg-cream-deep)',
                  color: 'var(--ink-900)',
                }}
              >
                <X size={17} />
              </button>
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar" style={{ marginBottom: 12 }}>
              {subjects.map((subj) => {
                const active = postSubject === subj.name;
                return (
                  <button
                    type="button"
                    key={subj.id}
                    onClick={() => setPostSubject(subj.name)}
                    className="btn-press shrink-0 border-none"
                    style={{
                      padding: '8px 13px',
                      borderRadius: 9999,
                      backgroundColor: active ? 'var(--accent-primary)' : 'var(--surface-white)',
                      color: active ? '#FFFFFF' : 'var(--ink-500)',
                      fontSize: 12.5,
                      fontWeight: 500,
                    }}
                  >
                    {subj.name}
                  </button>
                );
              })}
            </div>

            <textarea
              required
              rows={4}
              value={postDraft}
              onChange={(e) => setPostDraft(e.target.value)}
              placeholder="What clicked in your study session today?"
              className="w-full outline-none"
              style={{
                backgroundColor: 'var(--surface-white)',
                color: 'var(--ink-900)',
                border: '1px solid var(--border-strong)',
                borderRadius: 16,
                padding: '12px 14px',
                fontSize: 14,
                resize: 'none',
                marginBottom: 16,
              }}
            />

            <button
              type="submit"
              className="btn-press w-full border-none"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: '#FFFFFF',
                padding: '14px',
                borderRadius: 9999,
                fontSize: 14.5,
                fontWeight: 600,
              }}
            >
              Publish Post
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
