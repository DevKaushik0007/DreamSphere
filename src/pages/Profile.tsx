import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { BackgroundOrbs } from "@/components/layout/BackgroundOrbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Navigate } from "react-router-dom";
import { 
  User, 
  Camera, 
  Save, 
  Loader2, 
  Heart, 
  Bookmark, 
  MessageCircle, 
  Share2, 
  Target,
  Sparkles
} from "lucide-react";

const moodOptions = [
  { value: "calm", label: "Calm", emoji: "😌" },
  { value: "happy", label: "Happy", emoji: "😊" },
  { value: "creative", label: "Creative", emoji: "🎨" },
  { value: "peaceful", label: "Peaceful", emoji: "🌿" },
  { value: "excited", label: "Excited", emoji: "🔥" },
];

const interestOptions = [
  "Art", "Music", "Nature", "Travel", "Wellness", 
  "Technology", "Photography", "Writing", "Meditation", "Gaming"
];

// Sample user activity data
const userActivity = {
  likedPosts: [
    { id: 1, author: "Starlight Soul", avatar: "⭐", content: "Finding peace in the small moments...", gradient: "from-teal-400 to-blue-500", emoji: "🧘" },
    { id: 2, author: "Dreamy Artist", avatar: "🎨", content: "The AI understood exactly what I was feeling!", gradient: "from-yellow-400 to-pink-500", emoji: "🎨" },
  ],
  savedPosts: [
    { id: 1, author: "Starlight Soul", avatar: "⭐", content: "Finding peace in the small moments...", gradient: "from-teal-400 to-blue-500", emoji: "🧘" },
    { id: 3, author: "Luna Dreams", avatar: "🌙", content: "Just created this amazing sunset visualization!", gradient: "from-orange-400 to-purple-600", emoji: "🌅" },
  ],
  commentedPosts: [
    { id: 1, author: "Cosmic Creator", avatar: "🌌", content: "My DreamBoard is coming to life!", gradient: "from-purple-500 to-red-500", emoji: "🎯", myComment: "This is so inspiring!" },
  ],
  sharedPosts: [
    { id: 1, author: "Luna Dreams", avatar: "🌙", content: "Just created this amazing sunset visualization!", gradient: "from-orange-400 to-purple-600", emoji: "🌅" },
  ],
  dreams: [
    { id: 1, title: "Learn to meditate daily", emoji: "🧘", progress: 75, color: "from-teal-500 to-emerald-500" },
    { id: 2, title: "Create 100 AI artworks", emoji: "🎨", progress: 90, color: "from-orange-400 to-pink-500" },
    { id: 3, title: "Read 50 books this year", emoji: "📚", progress: 100, color: "from-amber-400 to-orange-500" },
  ],
};

const Profile = () => {
  const { user, profile, updateProfile, loading } = useAuth();
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);
  const [displayName, setDisplayName] = useState(profile?.display_name || "");
  const [bio, setBio] = useState(profile?.bio || "");
  const [moodPreference, setMoodPreference] = useState(profile?.mood_preference || "calm");
  const [interests, setInterests] = useState<string[]>(profile?.interests || []);
  const [activeTab, setActiveTab] = useState("profile");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const handleSave = async () => {
    setSaving(true);
    const { error } = await updateProfile({
      display_name: displayName,
      bio,
      mood_preference: moodPreference,
      interests,
    });
    setSaving(false);

    if (error) {
      toast({ title: "Failed to save", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Profile updated! ✨" });
    }
  };

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const PostCard = ({ post, type }: { post: any; type: string }) => (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass-card rounded-xl p-4 border border-white/10 hover:border-primary/30 transition-all"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-lg">
          {post.avatar}
        </div>
        <span className="font-medium">{post.author}</span>
      </div>
      <div className={`aspect-video rounded-lg bg-gradient-to-br ${post.gradient} flex items-center justify-center mb-3`}>
        <span className="text-4xl">{post.emoji}</span>
      </div>
      <p className="text-sm text-muted-foreground line-clamp-2">{post.content}</p>
      {type === "commented" && post.myComment && (
        <div className="mt-2 p-2 rounded-lg bg-primary/10 border border-primary/20">
          <p className="text-xs text-primary">Your comment: "{post.myComment}"</p>
        </div>
      )}
    </motion.div>
  );

  const DreamCard = ({ dream }: { dream: any }) => (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass-card rounded-xl p-4 border border-white/10 hover:border-primary/30 transition-all"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${dream.color} flex items-center justify-center text-xl`}>
          {dream.emoji}
        </div>
        <div className="flex-1">
          <h4 className="font-medium text-sm">{dream.title}</h4>
          <div className="flex items-center gap-2 mt-1">
            <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
              <div 
                className={`h-full rounded-full bg-gradient-to-r ${dream.color}`}
                style={{ width: `${dream.progress}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground">{dream.progress}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen relative">
      <BackgroundOrbs />
      <Navbar />

      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="font-serif text-3xl font-bold mb-2">Your Profile</h1>
            <p className="text-muted-foreground">Customize your DreamSphere experience</p>
          </motion.div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="profile" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Edit Profile
              </TabsTrigger>
              <TabsTrigger value="activity" className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                My Activity
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-card rounded-2xl p-6 border border-white/10 space-y-6"
              >
                {/* Avatar Section */}
                <div className="flex flex-col items-center gap-4">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl font-bold">
                      {displayName?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || "?"}
                    </div>
                    <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors">
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>

                {/* Display Name */}
                <div>
                  <label className="block text-sm font-medium mb-2">Display Name</label>
                  <Input
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Your display name"
                    className="bg-muted/50 border-white/10"
                  />
                </div>

                {/* Bio */}
                <div>
                  <label className="block text-sm font-medium mb-2">Bio</label>
                  <Textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell us about yourself..."
                    className="bg-muted/50 border-white/10 min-h-[100px] resize-none"
                  />
                </div>

                {/* Mood Preference */}
                <div>
                  <label className="block text-sm font-medium mb-3">Default Mood</label>
                  <div className="flex flex-wrap gap-2">
                    {moodOptions.map((mood) => (
                      <motion.button
                        key={mood.value}
                        type="button"
                        onClick={() => setMoodPreference(mood.value)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                          moodPreference === mood.value
                            ? "bg-primary/20 border-2 border-primary"
                            : "bg-muted/50 border-2 border-transparent hover:border-primary/30"
                        }`}
                      >
                        <span>{mood.emoji}</span>
                        <span className="text-sm">{mood.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Interests */}
                <div>
                  <label className="block text-sm font-medium mb-3">Interests</label>
                  <div className="flex flex-wrap gap-2">
                    {interestOptions.map((interest) => (
                      <motion.button
                        key={interest}
                        type="button"
                        onClick={() => toggleInterest(interest)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-4 py-2 rounded-full text-sm transition-all ${
                          interests.includes(interest)
                            ? "bg-primary/20 border-2 border-primary"
                            : "bg-muted/50 border-2 border-transparent hover:border-primary/30"
                        }`}
                      >
                        {interest}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Save Button */}
                <Button
                  variant="dream"
                  size="lg"
                  className="w-full"
                  onClick={handleSave}
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Profile
                    </>
                  )}
                </Button>
              </motion.div>
            </TabsContent>

            <TabsContent value="activity">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Liked Posts */}
                <div className="glass-card rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-2 mb-4">
                    <Heart className="w-5 h-5 text-accent" />
                    <h3 className="font-serif text-lg font-semibold">Liked Posts</h3>
                    <span className="text-sm text-muted-foreground ml-auto">{userActivity.likedPosts.length}</span>
                  </div>
                  {userActivity.likedPosts.length > 0 ? (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {userActivity.likedPosts.map((post) => (
                        <PostCard key={post.id} post={post} type="liked" />
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">No liked posts yet</p>
                  )}
                </div>

                {/* Saved Posts */}
                <div className="glass-card rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-2 mb-4">
                    <Bookmark className="w-5 h-5 text-primary" />
                    <h3 className="font-serif text-lg font-semibold">Saved Posts</h3>
                    <span className="text-sm text-muted-foreground ml-auto">{userActivity.savedPosts.length}</span>
                  </div>
                  {userActivity.savedPosts.length > 0 ? (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {userActivity.savedPosts.map((post) => (
                        <PostCard key={post.id} post={post} type="saved" />
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">No saved posts yet</p>
                  )}
                </div>

                {/* Commented Posts */}
                <div className="glass-card rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-2 mb-4">
                    <MessageCircle className="w-5 h-5 text-secondary" />
                    <h3 className="font-serif text-lg font-semibold">Commented Posts</h3>
                    <span className="text-sm text-muted-foreground ml-auto">{userActivity.commentedPosts.length}</span>
                  </div>
                  {userActivity.commentedPosts.length > 0 ? (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {userActivity.commentedPosts.map((post) => (
                        <PostCard key={post.id} post={post} type="commented" />
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">No commented posts yet</p>
                  )}
                </div>

                {/* Shared Posts */}
                <div className="glass-card rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-2 mb-4">
                    <Share2 className="w-5 h-5 text-emerald-500" />
                    <h3 className="font-serif text-lg font-semibold">Shared Posts</h3>
                    <span className="text-sm text-muted-foreground ml-auto">{userActivity.sharedPosts.length}</span>
                  </div>
                  {userActivity.sharedPosts.length > 0 ? (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {userActivity.sharedPosts.map((post) => (
                        <PostCard key={post.id} post={post} type="shared" />
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">No shared posts yet</p>
                  )}
                </div>

                {/* My Dreams */}
                <div className="glass-card rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="w-5 h-5 text-amber-500" />
                    <h3 className="font-serif text-lg font-semibold">My Dreams</h3>
                    <span className="text-sm text-muted-foreground ml-auto">{userActivity.dreams.length}</span>
                  </div>
                  {userActivity.dreams.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {userActivity.dreams.map((dream) => (
                        <DreamCard key={dream.id} dream={dream} />
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">No dreams added yet</p>
                  )}
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Profile;