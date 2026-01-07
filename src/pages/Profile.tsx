import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { BackgroundOrbs } from "@/components/layout/BackgroundOrbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Navigate } from "react-router-dom";
import { User, Camera, Save, Loader2 } from "lucide-react";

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

const Profile = () => {
  const { user, profile, updateProfile, loading } = useAuth();
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);
  const [displayName, setDisplayName] = useState(profile?.display_name || "");
  const [bio, setBio] = useState(profile?.bio || "");
  const [moodPreference, setMoodPreference] = useState(profile?.mood_preference || "calm");
  const [interests, setInterests] = useState<string[]>(profile?.interests || []);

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

  return (
    <div className="min-h-screen relative">
      <BackgroundOrbs />
      <Navbar />

      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="font-serif text-3xl font-bold mb-2">Your Profile</h1>
            <p className="text-muted-foreground">Customize your DreamSphere experience</p>
          </motion.div>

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
        </div>
      </main>
    </div>
  );
};

export default Profile;
