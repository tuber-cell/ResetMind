import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Shield, Play, Music, Dumbbell, BookOpen, Clock, Heart } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const UrgeRescue = () => {
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [initialTime] = useState(600);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isTimerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsTimerActive(false);
      toast({
        title: "You Did It! 🎉",
        description: "You've successfully ridden out the urge. That's real strength.",
        variant: "default"
      });
      setTimeLeft(initialTime);
    }

    return () => clearInterval(interval);
  }, [isTimerActive, timeLeft, initialTime]);

  const startTimer = () => {
    setIsTimerActive(true);
    toast({
      title: "Timer Started",
      description: "Breathe deeply. This feeling will pass.",
      variant: "default"
    });
  };

  const stopTimer = () => {
    setIsTimerActive(false);
    setTimeLeft(initialTime);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    return ((initialTime - timeLeft) / initialTime) * 100;
  };

  const rescueActions = [
    {
      title: "Listen to Music",
      description: "Calm your mind with soothing sounds",
      icon: Music,
      action: () => {
        window.open('https://open.spotify.com/playlist/37i9dQZF1DX3rxVfibe1L0', '_blank');
        toast({
          title: "Music Started",
          description: "Let the music wash over you and calm your mind.",
          variant: "default"
        });
      }
    },
    {
      title: "Do 20 Push-ups",
      description: "Channel that energy into strength",
      icon: Dumbbell,
      action: () => {
        toast({
          title: "Get Moving! 💪",
          description: "Feel the burn, not the urge. You're stronger than you think.",
          variant: "default"
        });
      }
    },
    {
      title: "Open Journal",
      description: "Write down what you're feeling",
      icon: BookOpen,
      action: () => {
        window.location.href = '/journal';
      }
    },
    {
      title: "Breathing Exercise",
      description: "4-7-8 breathing technique",
      icon: Heart,
      action: () => {
        toast({
          title: "Breathe With Me",
          description: "Inhale 4, hold 7, exhale 8. You're in control.",
          variant: "default"
        });
      }
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center justify-center gap-3">
          <Shield className="h-8 w-8 text-healing" />
          Having an Urge?
        </h1>
        <p className="text-xl text-muted-foreground mb-4">
          Let's ride it out together.
        </p>
        <div className="bg-healing/10 border border-healing/20 rounded-lg p-4 max-w-2xl mx-auto">
          <p className="text-lg font-medium text-healing">
            "You've come too far. Don't throw it away for 10 seconds of escape."
          </p>
        </div>
      </div>

      {/* Timer Section */}
      <Card className="mb-8 border-2 border-healing/20 bg-gradient-to-br from-card to-gentle/30">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl flex items-center justify-center gap-2">
            <Clock className="h-6 w-6 text-healing" />
            10-Minute Reset Timer
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="text-6xl md:text-8xl font-bold text-healing">
            {formatTime(timeLeft)}
          </div>
          
          <Progress 
            value={getProgressPercentage()} 
            className="w-full h-4"
          />
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!isTimerActive ? (
              <Button 
                onClick={startTimer} 
                size="lg" 
                variant="healing"
                className="px-8"
              >
                <Play className="h-5 w-5 mr-2" />
                Start Timer
              </Button>
            ) : (
              <Button 
                onClick={stopTimer} 
                size="lg" 
                variant="gentle"
                className="px-8"
              >
                Stop Timer
              </Button>
            )}
          </div>
          
          {isTimerActive && (
            <div className="bg-calm/20 rounded-lg p-4">
              <p className="text-sm text-muted-foreground">
                🌬️ Focus on your breathing. The urge is temporary, but your strength is permanent.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Rescue Actions */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-center text-foreground mb-6">
          Emergency Tools
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {rescueActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-healing/50 cursor-pointer"
                onClick={action.action}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-healing to-calm rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{action.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {action.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Motivation Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-success/10 to-healing/10 border-success/20">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-success mb-2">
              Remember Your Why
            </h3>
            <p className="text-muted-foreground text-sm">
              You started this journey for a reason. Think about the person you want to become, 
              the relationships you want to build, and the life you want to live.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-calm/10 to-gentle/20 border-calm/20">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-calm mb-2">
              This Too Shall Pass
            </h3>
            <p className="text-muted-foreground text-sm">
              Urges are like waves - they build, peak, and then crash. You don't have to fight the wave, 
              just ride it out. It will pass.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Support Message */}
      <Card className="bg-gradient-to-r from-healing/10 to-calm/10 border-healing/20">
        <CardContent className="p-6 text-center">
          <h3 className="text-xl font-semibold text-foreground mb-2">
            You're Not Alone
          </h3>
          <p className="text-muted-foreground">
            Millions of people have felt exactly what you're feeling right now. 
            The difference is that you're here, fighting for your freedom. That takes courage.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default UrgeRescue;