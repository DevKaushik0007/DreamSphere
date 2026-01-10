import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { BackgroundOrbs } from "@/components/layout/BackgroundOrbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useFeed } from "@/hooks/useFeed";
import { useAuth } from "@/contexts/AuthContext";
import { 
  Users, 
  Heart, 
  MessageCircle, 
  Share2,
  Bookmark,
  MoreHorizontal,
  Sparkles,
  TrendingUp,
  Send,
  UserPlus,
  Check,
  Loader2
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Creator {
  id: number;
  name: string;
  emoji: string;
  isFollowing: boolean;
}

const trendingTopics = [
  { name: "Mindfulness", count: "2.4k posts" },
  { name: "AI Art", count: "1.8k posts" },
  { name: "Gratitude", count: "1.2k posts" },
  { name: "Dreams", count: "980 posts" },
];

const initialCreators: Creator[] = [
  { id: 1, name: "Blossom Artist", emoji: "🌸", isFollowing: false },
  { id: 2, name: "Mystic Mind", emoji: "🔮", isFollowing: false },
  { id: 3, name: "Cloud Dreamer", emoji: "☁️", isFollowing: false },
];

const Feed = () => {
  const { user } = useAuth();
  const { posts, loading, toggleLike, toggleSave, addComment, sharePost, createPost } = useFeed();
  const [creators, setCreators] = useState<Creator[]>(initialCreators);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [sharePostId, setSharePostId] = useState<string | null>(null);
  const [createPostOpen, setCreatePostOpen] = useState(false);
  const [newPostContent, setNewPostContent] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const selectedPost = posts.find((p) => p.id === selectedPostId);
  const postToShare = posts.find((p) => p.id === sharePostId);

  const handleShare = (postId: string) => {
    setSharePostId(postId);
    setShareDialogOpen(true);
  };

  const copyShareLink = () => {
    if (sharePostId) {
      sharePost(sharePostId);
    }
    setShareDialogOpen(false);
  };

  const openComments = (postId: string) => {
    setSelectedPostId(postId);
    setCommentText("");
  };

  const handleAddComment = () => {
    if (!commentText.trim() || !selectedPostId) return;
    addComment(selectedPostId, commentText);
    setCommentText("");
  };

  const toggleFollow = (creatorId: number) => {
    setCreators(creators.map(creator => {
      if (creator.id === creatorId) {
        const newFollowing = !creator.isFollowing;
        toast.success(newFollowing ? `Following ${creator.name}! 🎉` : `Unfollowed ${creator.name}`);
        return { ...creator, isFollowing: newFollowing };
      }
      return creator;
    }));
  };

  const handleCreatePost = async () => {
    if (!newPostContent.trim()) {
      toast.error("Please write something to share");
      return;
    }

    setIsCreating(true);
    await createPost(newPostContent);
    setNewPostContent("");
    setCreatePostOpen(false);
    setIsCreating(false);
  };

  const formatTimestamp = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return "Just now";
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="min-h-screen relative">
        <BackgroundOrbs />
        <Navbar />
        <div className="pt-24 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <BackgroundOrbs />
      <Navbar />
      
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Community Feed</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Discover <span className="text-gradient-aurora">Dreams</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Connect with fellow dreamers, share your creations, and find inspiration
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Feed */}
            <div className="lg:col-span-2 space-y-6">
              {posts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * Math.min(index, 5) }}
                  className="glass-card rounded-2xl border border-white/10 overflow-hidden"
                >
                  {/* Post Header */}
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl">
                        {post.author_avatar}
                      </div>
                      <div>
                        <h4 className="font-semibold">{post.author_name}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{formatTimestamp(post.created_at)}</span>
                          <span>•</span>
                          <span className="text-primary">{post.author_mood}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="w-5 h-5" />
                    </Button>
                  </div>

                  {/* Post Content */}
                  <div className="px-4 pb-3">
                    <p className="text-foreground leading-relaxed">{post.content}</p>
                  </div>

                  {/* Post Image */}
                  {post.image_gradient && post.image_emoji && (
                    <div className={`aspect-video bg-gradient-to-br ${post.image_gradient} flex items-center justify-center`}>
                      <motion.span 
                        className="text-8xl"
                        animate={{ y: [0, -10, 0], rotate: [0, 5, 0, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                      >
                        {post.image_emoji}
                      </motion.span>
                    </div>
                  )}

                  {/* Post Actions */}
                  <div className="p-4 flex items-center justify-between border-t border-white/10">
                    <div className="flex items-center gap-4">
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => toggleLike(post.id)}
                        className={`flex items-center gap-2 transition-colors ${post.isLiked ? 'text-accent' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-accent' : ''}`} />
                        <span className="text-sm">{post.likes}</span>
                      </motion.button>
                      <button 
                        onClick={() => openComments(post.id)}
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span className="text-sm">{post.comments.length}</span>
                      </button>
                      <button 
                        onClick={() => handleShare(post.id)}
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Share2 className="w-5 h-5" />
                      </button>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleSave(post.id)}
                      className={`transition-colors ${post.isSaved ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                      <Bookmark className={`w-5 h-5 ${post.isSaved ? 'fill-primary' : ''}`} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* Trending Topics */}
              <div className="glass-card rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h3 className="font-serif text-lg font-semibold">Trending</h3>
                </div>
                <div className="space-y-3">
                  {trendingTopics.map((topic) => (
                    <div key={topic.name} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                      <span className="font-medium">#{topic.name}</span>
                      <span className="text-sm text-muted-foreground">{topic.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggested Creators */}
              <div className="glass-card rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-accent" />
                  <h3 className="font-serif text-lg font-semibold">Suggested Creators</h3>
                </div>
                <div className="space-y-4">
                  {creators.map((creator) => (
                    <div key={creator.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/50 to-accent/50 flex items-center justify-center text-lg">
                          {creator.emoji}
                        </div>
                        <span className="text-sm font-medium">{creator.name}</span>
                      </div>
                      <Button 
                        variant={creator.isFollowing ? "default" : "outline"} 
                        size="sm"
                        onClick={() => toggleFollow(creator.id)}
                      >
                        {creator.isFollowing ? (
                          <>
                            <Check className="w-3 h-3 mr-1" />
                            Following
                          </>
                        ) : (
                          <>
                            <UserPlus className="w-3 h-3 mr-1" />
                            Follow
                          </>
                        )}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Create */}
              <div className="glass-card rounded-2xl p-6 border border-primary/30 bg-primary/5">
                <h3 className="font-serif text-lg font-semibold mb-2">Share Your Dream</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Create something beautiful and share it with the community.
                </p>
                <Button 
                  variant="dream" 
                  className="w-full" 
                  onClick={() => {
                    if (!user) {
                      toast.error("Please sign in to create a post");
                      return;
                    }
                    setCreatePostOpen(true);
                  }}
                >
                  <Sparkles className="w-4 h-4" />
                  Create Post
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Comments Dialog */}
      <Dialog open={!!selectedPostId} onOpenChange={() => setSelectedPostId(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Comments ({selectedPost?.comments.length || 0})
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 max-h-[400px] overflow-y-auto">
            {selectedPost?.comments.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No comments yet. Be the first!</p>
            ) : (
              selectedPost?.comments.map((comment) => (
                <div key={comment.id} className="flex gap-3 p-3 rounded-lg bg-muted/30">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/50 to-accent/50 flex items-center justify-center text-sm">
                    {comment.author_avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{comment.author_name}</span>
                      <span className="text-xs text-muted-foreground">{formatTimestamp(comment.created_at)}</span>
                    </div>
                    <p className="text-sm mt-1">{comment.content}</p>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="flex gap-2 pt-4 border-t">
            <Input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1"
              onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
            />
            <Button onClick={handleAddComment} size="icon">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Share Dialog */}
      <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Share2 className="w-5 h-5" />
              Share Post
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-muted/30">
              <p className="text-sm line-clamp-2">{postToShare?.content}</p>
            </div>
            <Button onClick={copyShareLink} className="w-full">
              Copy Link
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Post Dialog */}
      <Dialog open={createPostOpen} onOpenChange={setCreatePostOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Share Your Dream
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              placeholder="What's on your mind? Share your dreams, thoughts, or creations..."
              className="min-h-[150px] resize-none"
            />
            <Button 
              onClick={handleCreatePost} 
              className="w-full" 
              disabled={isCreating}
            >
              {isCreating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sharing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Share Dream
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Feed;
