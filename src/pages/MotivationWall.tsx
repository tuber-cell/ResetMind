import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { MessageSquareHeart, Plus, Heart, Lightbulb, Zap, Filter } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface MotivationPost {
  id: string;
  message: string;
  type: 'hope' | 'strong' | 'general';
  timestamp: number;
  likes: number;
}

const defaultPosts: MotivationPost[] = [
  {
    id: '1',
    message: "Day 47 clean. The brain fog is finally lifting. I can think clearly for the first time in years. Don't give up - it gets better.",
    type: 'hope',
    timestamp: Date.now() - 86400000,
    likes: 23
  },
  {
    id: '2',
    message: "Every urge you resist makes you stronger. Every 'no' is a victory. You're not just avoiding something bad - you're choosing something better.",
    type: 'strong',
    timestamp: Date.now() - 172800000,
    likes: 45
  },
  {
    id: '3',
    message: "Your future self is cheering you on right now. Every moment of resistance is an investment in the person you're becoming.",
    type: 'general',
    timestamp: Date.now() - 259200000,
    likes: 31
  },
  {
    id: '4',
    message: "90 days completed! My relationships are deeper, my confidence is real, and I remember what it feels like to be fully alive. If I can do it, so can you.",
    type: 'hope',
    timestamp: Date.now() - 345600000,
    likes: 67
  },
  {
    id: '5',
    message: "The pain you feel today is the strength you'll have tomorrow. Embrace the discomfort - it means you're growing.",
    type: 'strong',
    timestamp: Date.now() - 432000000,
    likes: 28
  },
  {
    id: '6',
    message: "You are not your thoughts. You are not your urges. You are the consciousness that observes them and chooses how to respond.",
    type: 'general',
    timestamp: Date.now() - 518400000,
    likes: 42
  }
];

const MotivationWall = () => {
  const [posts, setPosts] = useState<MotivationPost[]>(defaultPosts);
  const [newMessage, setNewMessage] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'hope' | 'strong'>('all');
  const [likedPosts, setLikedPosts] = useState<string[]>(() => {
    return JSON.parse(localStorage.getItem('likedPosts') || '[]');
  });

  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem('motivationPosts') || '[]');
    if (savedPosts.length > 0) {
      setPosts([...savedPosts, ...defaultPosts].sort((a, b) => b.timestamp - a.timestamp));
    }
  }, []);

  const addPost = (type: 'hope' | 'strong' | 'general') => {
    if (!newMessage.trim()) return;

    const newPost: MotivationPost = {
      id: Date.now().toString(),
      message: newMessage,
      type,
      timestamp: Date.now(),
      likes: 0
    };

    const userPosts = JSON.parse(localStorage.getItem('motivationPosts') || '[]');
    const updatedUserPosts = [newPost, ...userPosts];
    localStorage.setItem('motivationPosts', JSON.stringify(updatedUserPosts));

    const allPosts = [newPost, ...posts].sort((a, b) => b.timestamp - a.timestamp);
    setPosts(allPosts);
    setNewMessage('');

    toast({
      title: "Message Posted! 💪",
      description: "Your words might be exactly what someone needs to hear today.",
      variant: "default"
    });
  };

  const toggleLike = (postId: string) => {
    const isLiked = likedPosts.includes(postId);
    let updatedLikedPosts;

    if (isLiked) {
      updatedLikedPosts = likedPosts.filter(id => id !== postId);
    } else {
      updatedLikedPosts = [...likedPosts, postId];
    }

    setLikedPosts(updatedLikedPosts);
    localStorage.setItem('likedPosts', JSON.stringify(updatedLikedPosts));

    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: isLiked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  const filteredPosts = selectedFilter === 'all' 
    ? posts 
    : posts.filter(post => post.type === selectedFilter);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'hope': return 'bg-healing text-white';
      case 'strong': return 'bg-success text-white';
      default: return 'bg-calm text-foreground';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'hope': return Lightbulb;
      case 'strong': return Zap;
      default: return Heart;
    }
  };

  const formatTimeAgo = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  return (
    <div className="max-w-4xl mx-auto p-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center justify-center gap-3">
          <MessageSquareHeart className="h-8 w-8 text-healing" />
          Motivation Wall
        </h1>
        <p className="text-xl text-muted-foreground mb-4">
          Share hope. Find strength. Together we're unstoppable.
        </p>
        <div className="bg-healing/10 border border-healing/20 rounded-lg p-4 max-w-2xl mx-auto">
          <p className="text-lg text-healing">
            Your story can be someone's survival guide.
          </p>
        </div>
      </div>

      {/* Add New Message */}
      <Card className="mb-8 border-2 border-healing/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5 text-healing" />
            Share Your Message
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Share your victory, insight, or encouragement..."
            className="min-h-[100px] resize-none"
            maxLength={280}
          />
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">
              {newMessage.length}/280 characters
            </span>
            <div className="flex gap-2">
              <Button 
                variant="gentle" 
                size="sm"
                onClick={() => addPost('hope')}
                disabled={!newMessage.trim()}
              >
                <Lightbulb className="h-4 w-4 mr-1" />
                Give Hope
              </Button>
              <Button 
                variant="success" 
                size="sm"
                onClick={() => addPost('strong')}
                disabled={!newMessage.trim()}
              >
                <Zap className="h-4 w-4 mr-1" />
                Share Strength
              </Button>
              <Button 
                variant="calm" 
                size="sm"
                onClick={() => addPost('general')}
                disabled={!newMessage.trim()}
              >
                <Heart className="h-4 w-4 mr-1" />
                General
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6 justify-center">
        <Button
          variant={selectedFilter === 'all' ? 'healing' : 'gentle'}
          size="sm"
          onClick={() => setSelectedFilter('all')}
          className="flex items-center gap-2"
        >
          <Filter className="h-4 w-4" />
          All Messages
        </Button>
        <Button
          variant={selectedFilter === 'hope' ? 'healing' : 'gentle'}
          size="sm"
          onClick={() => setSelectedFilter('hope')}
          className="flex items-center gap-2"
        >
          <Lightbulb className="h-4 w-4" />
          I Need Hope
        </Button>
        <Button
          variant={selectedFilter === 'strong' ? 'success' : 'gentle'}
          size="sm"
          onClick={() => setSelectedFilter('strong')}
          className="flex items-center gap-2"
        >
          <Zap className="h-4 w-4" />
          I Feel Strong
        </Button>
      </div>

      {/* Messages */}
      <div className="space-y-4">
        {filteredPosts.map((post) => {
          const TypeIcon = getTypeIcon(post.type);
          const isLiked = likedPosts.includes(post.id);
          
          return (
            <Card key={post.id} className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getTypeColor(post.type)}`}>
                    <TypeIcon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-foreground mb-3 leading-relaxed">
                      {post.message}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getTypeColor(post.type)}`}
                        >
                          {post.type === 'hope' ? 'Hope' : post.type === 'strong' ? 'Strength' : 'General'}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {formatTimeAgo(post.timestamp)}
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleLike(post.id)}
                        className={`flex items-center gap-1 ${isLiked ? 'text-healing' : 'text-muted-foreground'}`}
                      >
                        <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                        {post.likes}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredPosts.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <MessageSquareHeart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No messages yet
            </h3>
            <p className="text-muted-foreground">
              Be the first to share some {selectedFilter === 'hope' ? 'hope' : selectedFilter === 'strong' ? 'strength' : 'motivation'}!
            </p>
          </CardContent>
        </Card>
      )}

      {/* Community Guidelines */}
      <Card className="mt-8 bg-gradient-to-r from-healing/10 to-calm/10 border-healing/20">
        <CardContent className="p-6 text-center">
          <h3 className="text-xl font-semibold text-foreground mb-2">
            This is a Safe Space
          </h3>
          <p className="text-muted-foreground text-sm">
            We're all here to heal and grow. Please keep messages supportive, honest, and encouraging. 
            No judgment, no shame - only compassion and strength.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default MotivationWall;