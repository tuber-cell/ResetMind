import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Target, BookOpen, Calendar } from 'lucide-react';
import heroImage from '@/assets/hero-nature.jpg';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-background/90" />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Tired of Porn Controlling You?<br />
            <span className="text-healing">Start Your Reboot.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            A calming, science-based space to quit porn and reclaim your focus.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link to="/tracker">
              <Button size="lg" variant="healing" className="w-full sm:w-auto px-8 py-4 text-lg">
                Start My Reset
              </Button>
            </Link>
            <Link to="/learn">
              <Button size="lg" variant="gentle" className="w-full sm:w-auto px-8 py-4 text-lg">
                Explore Tools
              </Button>
            </Link>
          </div>
          
          <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border shadow-lg">
            <p className="text-lg font-medium text-healing mb-2">
              "You're not weak. You're healing."
            </p>
            <p className="text-sm text-muted-foreground">
              Join thousands on their journey to freedom
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
            Your Journey to Freedom Starts Here
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            Science-backed tools designed to help you break free, build healthy habits, and reclaim your life.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-healing/50">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-healing to-calm rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Calendar className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
                <p className="text-muted-foreground text-sm">
                  Monitor your streak and celebrate every victory on your healing journey.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-healing/50">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-success to-healing rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Daily Journal</h3>
                <p className="text-muted-foreground text-sm">
                  Reflect, understand triggers, and build self-awareness through guided journaling.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-healing/50">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-warning to-healing rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Urge Rescue</h3>
                <p className="text-muted-foreground text-sm">
                  Emergency tools to help you ride out urges and stay on track.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-healing/50">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-calm to-success rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Build Habits</h3>
                <p className="text-muted-foreground text-sm">
                  Replace old patterns with healthy habits that support your new lifestyle.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-br from-gentle to-calm/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Take Control?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Your future self is waiting. Every moment you delay is a moment you could be healing.
          </p>
          <Link to="/tracker">
            <Button size="lg" variant="healing" className="px-12 py-4 text-lg">
              Begin Your Journey Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;