import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Calendar, Trophy, Target, AlertTriangle, Sparkles } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface RelapseData {
  date: string;
  triggers: string;
  feelings: string;
}

const StreakTracker = () => {
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [lastResetDate, setLastResetDate] = useState<string>('');
  const [relapseDialogOpen, setRelapseDialogOpen] = useState(false);
  const [triggers, setTriggers] = useState('');
  const [feelings, setFeelings] = useState('');

  useEffect(() => {
    // Load data from localStorage
    const savedCurrentStreak = localStorage.getItem('currentStreak');
    const savedLongestStreak = localStorage.getItem('longestStreak');
    const savedLastReset = localStorage.getItem('lastResetDate');

    if (savedCurrentStreak) setCurrentStreak(parseInt(savedCurrentStreak));
    if (savedLongestStreak) setLongestStreak(parseInt(savedLongestStreak));
    if (savedLastReset) setLastResetDate(savedLastReset);

    // Calculate current streak based on last reset date
    if (savedLastReset) {
      const lastReset = new Date(savedLastReset);
      const today = new Date();
      const diffTime = Math.abs(today.getTime() - lastReset.getTime());
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      setCurrentStreak(diffDays);
      localStorage.setItem('currentStreak', diffDays.toString());
    }
  }, []);

  const handleRelapse = () => {
    const today = new Date().toISOString().split('T')[0];
    
    // Update longest streak if current is higher
    if (currentStreak > longestStreak) {
      setLongestStreak(currentStreak);
      localStorage.setItem('longestStreak', currentStreak.toString());
    }

    // Save relapse data
    const relapseData: RelapseData = {
      date: today,
      triggers,
      feelings
    };
    
    const existingRelapses = JSON.parse(localStorage.getItem('relapses') || '[]');
    existingRelapses.push(relapseData);
    localStorage.setItem('relapses', JSON.stringify(existingRelapses));

    // Reset streak
    setCurrentStreak(0);
    setLastResetDate(today);
    localStorage.setItem('currentStreak', '0');
    localStorage.setItem('lastResetDate', today);

    // Clear form
    setTriggers('');
    setFeelings('');
    setRelapseDialogOpen(false);

    toast({
      title: "Reset Complete",
      description: "Remember: You're not starting from zero. You're starting with experience.",
      variant: "default"
    });
  };

  const logVictory = () => {
    const today = new Date().toISOString().split('T')[0];
    const victories = JSON.parse(localStorage.getItem('victories') || '[]');
    
    if (!victories.includes(today)) {
      victories.push(today);
      localStorage.setItem('victories', JSON.stringify(victories));
      
      toast({
        title: "Victory Logged! 🎉",
        description: "Another day of freedom. You're building strength.",
        variant: "default"
      });
    } else {
      toast({
        title: "Already logged today",
        description: "Keep going strong!",
        variant: "default"
      });
    }
  };

  const getStreakMessage = () => {
    if (currentStreak === 0) return "Today is day one. You've got this.";
    if (currentStreak === 1) return "One day strong! The journey begins.";
    if (currentStreak < 7) return "Building momentum, one day at a time.";
    if (currentStreak < 30) return "You're developing real strength!";
    if (currentStreak < 90) return "Incredible progress! Your brain is healing.";
    return "You've become unstoppable. Amazing work!";
  };

  const getProgressColor = () => {
    if (currentStreak < 7) return "from-warning to-calm";
    if (currentStreak < 30) return "from-healing to-calm";
    if (currentStreak < 90) return "from-success to-healing";
    return "from-success to-calm";
  };

  return (
    <div className="max-w-4xl mx-auto p-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          Your Progress Tracker
        </h1>
        <p className="text-muted-foreground">
          Every day counts. Every choice matters.
        </p>
      </div>

      {/* Main Streak Display */}
      <Card className="mb-8 border-2 border-healing/20 bg-gradient-to-br from-card to-gentle/30">
        <CardContent className="p-8 text-center">
          <div className={`text-6xl md:text-8xl font-bold bg-gradient-to-r ${getProgressColor()} bg-clip-text text-transparent mb-4`}>
            {currentStreak}
          </div>
          <p className="text-xl md:text-2xl font-semibold text-foreground mb-2">
            Days Clean
          </p>
          <p className="text-muted-foreground mb-6">
            {getStreakMessage()}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={logVictory} variant="success" size="lg" className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Log Today's Victory
            </Button>
            
            <Dialog open={relapseDialogOpen} onOpenChange={setRelapseDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="destructive" size="lg" className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  I Relapsed
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Reflect and Reset</DialogTitle>
                  <DialogDescription>
                    This isn't failure - it's data. Let's learn from this moment.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="triggers">What triggered this relapse?</Label>
                    <Textarea
                      id="triggers"
                      value={triggers}
                      onChange={(e) => setTriggers(e.target.value)}
                      placeholder="Stress, boredom, emotions, situations..."
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="feelings">How are you feeling right now?</Label>
                    <Textarea
                      id="feelings"
                      value={feelings}
                      onChange={(e) => setFeelings(e.target.value)}
                      placeholder="Disappointed, frustrated, determined..."
                      className="mt-1"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="gentle" onClick={() => setRelapseDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleRelapse} variant="healing">
                    Reset & Learn
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Trophy className="h-4 w-4 text-warning" />
              Longest Streak
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{longestStreak} days</div>
            <p className="text-sm text-muted-foreground mt-1">
              Your personal best
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4 text-healing" />
              Last Reset
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-healing">
              {lastResetDate ? new Date(lastResetDate).toLocaleDateString() : 'Never'}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              New beginning
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Target className="h-4 w-4 text-success" />
              Next Milestone
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">
              {currentStreak < 7 ? 7 : currentStreak < 30 ? 30 : currentStreak < 90 ? 90 : 365} days
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {currentStreak < 7 ? '1 week' : 
               currentStreak < 30 ? '1 month' : 
               currentStreak < 90 ? '90 days' : '1 year'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Motivation */}
      <Card className="mt-8 bg-gradient-to-r from-healing/10 to-calm/10 border-healing/20">
        <CardContent className="p-6 text-center">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Remember Why You Started
          </h3>
          <p className="text-muted-foreground">
            Each day you resist is a day you reclaim your power, focus, and authentic self. 
            You're not just breaking a habit - you're building a new life.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default StreakTracker;