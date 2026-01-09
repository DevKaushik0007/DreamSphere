import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { BackgroundOrbs } from "@/components/layout/BackgroundOrbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { 
  Users, 
  Heart, 
  MessageCircle, 
  Share2,
  Bookmark,
  MoreHorizontal,
  Sparkles,
  TrendingUp,
  X,
  Send,
  Copy,
  UserPlus,
  Check
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Comment {
  id: number;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
}

interface FeedPost {
  id: number;
  author: {
    name: string;
    avatar: string;
    mood: string;
  };
  content: string;
  image?: {
    gradient: string;
    emoji: string;
  };
  likes: number;
  comments: Comment[];
  timestamp: string;
  isLiked: boolean;
  isSaved: boolean;
}

interface Creator {
  id: number;
  name: string;
  emoji: string;
  isFollowing: boolean;
}

const initialPosts: FeedPost[] = [
  {
    id: 1,
    author: { name: "Luna Dreams", avatar: "🌙", mood: "Creative" },
    content: "Just created this amazing sunset visualization! AI helped me turn my feelings into art. The process was so therapeutic 💜",
    image: { gradient: "from-orange-400 via-pink-500 to-purple-600", emoji: "🌅" },
    likes: 234,
    comments: [
      { id: 1, author: "Star Soul", avatar: "⭐", content: "This is absolutely beautiful!", timestamp: "1h ago" },
      { id: 2, author: "Dream Walker", avatar: "🌈", content: "Love the colors!", timestamp: "45m ago" },
    ],
    timestamp: "2h ago",
    isLiked: false,
    isSaved: false,
  },
  {
    id: 2,
    author: { name: "Starlight Soul", avatar: "⭐", mood: "Peaceful" },
    content: "Finding peace in the small moments. Today's journal entry was all about gratitude and mindfulness. 🧘‍♀️",
    image: { gradient: "from-teal-400 via-blue-500 to-purple-500", emoji: "🧘" },
    likes: 189,
    comments: [
      { id: 1, author: "Cosmic Mind", avatar: "🌌", content: "Such a calming post 💙", timestamp: "2h ago" },
    ],
    timestamp: "4h ago",
    isLiked: true,
    isSaved: true,
  },
  {
    id: 3,
    author: { name: "Cosmic Creator", avatar: "🌌", mood: "Excited" },
    content: "My DreamBoard is coming to life! Already achieved 3 goals this month. Never thought visualization could be this powerful! 🚀",
    image: { gradient: "from-purple-500 via-pink-500 to-red-500", emoji: "🎯" },
    likes: 456,
    comments: [],
    timestamp: "6h ago",
    isLiked: false,
    isSaved: false,
  },
  {
    id: 4,
    author: { name: "Dreamy Artist", avatar: "🎨", mood: "Happy" },
    content: "The AI understood exactly what I was feeling! This artwork captures my joy perfectly. DreamSphere is magic ✨",
    image: { gradient: "from-yellow-400 via-orange-500 to-pink-500", emoji: "🎨" },
    likes: 312,
    comments: [
      { id: 1, author: "Luna Dreams", avatar: "🌙", content: "You're so talented!", timestamp: "5h ago" },
      { id: 2, author: "Star Soul", avatar: "⭐", content: "Inspiring work!", timestamp: "4h ago" },
    ],
    timestamp: "8h ago",
    isLiked: true,
    isSaved: false,
  },
];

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
  const [posts, setPosts] = useState<FeedPost[]>(initialPosts);
  const [creators, setCreators] = useState<Creator[]>(initialCreators);
  const [selectedPost, setSelectedPost] = useState<FeedPost | null>(null);
  const [commentText, setCommentText] = useState("");
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [sharePost, setSharePost] = useState<FeedPost | null>(null);
  const [createPostOpen, setCreatePostOpen] = useState(false);
  const [newPostContent, setNewPostContent] = useState("");

  const toggleLike = (postId: number) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const newLiked = !post.isLiked;
        if (newLiked) {
          toast.success("Added to favorites! 💜");
        }
        return { ...post, isLiked: newLiked, likes: newLiked ? post.likes + 1 : post.likes - 1 };
      }
      return post;
    }));
  };

  const toggleSave = (postId: number) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const newSaved = !post.isSaved;
        toast.success(newSaved ? "Post saved! 📌" : "Post removed from saved");
        return { ...post, isSaved: newSaved };
      }
      return post;
    }));
  };

  const handleShare = (post: FeedPost) => {
    setSharePost(post);
    setShareDialogOpen(true);
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(`https://dreamsphere.ai/post/${sharePost?.id}`);
    toast.success("Link copied to clipboard! 🔗");
    setShareDialogOpen(false);
  };

  const openComments = (post: FeedPost) => {
    setSelectedPost(post);
    setCommentText("");
  };

  const addComment = () => {
    if (!commentText.trim() || !selectedPost) return;
    
    const newComment: Comment = {
      id: Date.now(),
      author: "You",
      avatar: "🌟",
      content: commentText,
      timestamp: "Just now",
    };

    setPosts(posts.map(post => 
      post.id === selectedPost.id 
        ? { ...post, comments: [...post.comments, newComment] }
        : post
    ));
    
    setSelectedPost(prev => prev ? { ...prev, comments: [...prev.comments, newComment] } : null);
    setCommentText("");
    toast.success("Comment added! 💬");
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

  const createPost = () => {
    if (!newPostContent.trim()) {
      toast.error("Please write something to share");
      return;
    }

    const newPost: FeedPost = {
      id: Date.now(),
      author: { name: "You", avatar: "🌟", mood: "Creative" },
      content: newPostContent,
      image: { gradient: "from-purple-500 via-pink-500 to-rose-500", emoji: "✨" },
      likes: 0,
      comments: [],
      timestamp: "Just now",
      isLiked: false,
      isSaved: false,
    };

    setPosts([newPost, ...posts]);
    setNewPostContent("");
    setCreatePostOpen(false);
    toast.success("Your dream has been shared! 🌟");
  };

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
                  transition={{ delay: 0.1 * index }}
                  className="glass-card rounded-2xl border border-white/10 overflow-hidden"
                >
                  {/* Post Header */}
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl">
                        {post.author.avatar}
                      </div>
                      <div>
                        <h4 className="font-semibold">{post.author.name}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{post.timestamp}</span>
                          <span>•</span>
                          <span className="text-primary">{post.author.mood}</span>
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
                  {post.image && (
                    <div className={`aspect-video bg-gradient-to-br ${post.image.gradient} flex items-center justify-center`}>
                      <motion.span 
                        className="text-8xl"
                        animate={{ y: [0, -10, 0], rotate: [0, 5, 0, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                      >
                        {post.image.emoji}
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
                        onClick={() => openComments(post)}
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span className="text-sm">{post.comments.length}</span>
                      </button>
                      <button 
                        onClick={() => handleShare(post)}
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
                <Button variant="dream" className="w-full" onClick={() => setCreatePostOpen(true)}>
                  <Sparkles className="w-4 h-4" />
                  Create Post
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Comments Dialog */}
      <Dialog open={!!selectedPost} onOpenChange={() => setSelectedPost(null)}>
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
                    {comment.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{comment.author}</span>
                      <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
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
              onKeyDown={(e) => e.key === "Enter" && addComment()}
            />
            <Button onClick={addComment} disabled={!commentText.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Share Dialog */}
      <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Share2 className="w-5 h-5" />
              Share Post
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Share this dream with others!
            </p>
            <div className="flex gap-2">
              <Input 
                value={`https://dreamsphere.ai/post/${sharePost?.id}`} 
                readOnly 
                className="flex-1"
              />
              <Button onClick={copyShareLink}>
                <Copy className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex justify-center gap-4 pt-4">
              <Button variant="outline" size="lg" onClick={() => {
                toast.success("Shared to Twitter! 🐦");
                setShareDialogOpen(false);
              }}>
                Twitter
              </Button>
              <Button variant="outline" size="lg" onClick={() => {
                toast.success("Shared to Facebook! 📘");
                setShareDialogOpen(false);
              }}>
                Facebook
              </Button>
            </div>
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
              className="min-h-[150px]"
            />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setCreatePostOpen(false)}>
                Cancel
              </Button>
              <Button variant="dream" onClick={createPost}>
                <Sparkles className="w-4 h-4" />
                Share Dream
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Feed;