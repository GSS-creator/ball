import { useState, useEffect } from 'react';
import { Scene3D } from '@/components/Scene3D';
import { PredictionDisplay } from '@/components/PredictionDisplay';
import { FeatureInputs, FeatureValues } from '@/components/FeatureInputs';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { CalendarIcon, Sparkles, Info, Globe, Mail, Phone, Server } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { footballTeams } from '@/data/teams';
import { usePrediction } from '@/hooks/usePrediction';
import { toast } from 'sonner';

const Index = () => {
  const [homeTeam, setHomeTeam] = useState<string>('');
  const [awayTeam, setAwayTeam] = useState<string>('');
  const [matchDate, setMatchDate] = useState<Date>();
  const [ngrokUrl, setNgrokUrl] = useState<string>('');
  const [featureValues, setFeatureValues] = useState<FeatureValues>({
    last5AvgGoals: 1.5,
    last5WinRate: 0.6,
    rollingAvgGoals: 1.8,
    rollingAvgPossession: 55,
    rollingAvgShots: 12,
    rollingAvgShotsOnTarget: 5,
    rollingAvgPassAccuracy: 85,
    seasonForm: 0.7
  });

  const { prediction, loading, makePrediction } = usePrediction();
  
  // Load saved ngrok URL from localStorage on component mount
  useEffect(() => {
    const savedNgrokUrl = localStorage.getItem('ngrokServerUrl');
    if (savedNgrokUrl) {
      setNgrokUrl(savedNgrokUrl);
    }
  }, []);

  const handlePredict = async () => {
    if (!homeTeam || !awayTeam || !matchDate) {
      toast.error('Please select both teams and a match date');
      return;
    }

    if (homeTeam === awayTeam) {
      toast.error('Please select different teams');
      return;
    }

    toast.success('Analyzing match data...');
    const result = await makePrediction(homeTeam, awayTeam, matchDate, featureValues);
    
    if (!result) {
      toast.error('Failed to get prediction. Please check your server connection and try again.');
    } else {
      toast.success('Prediction completed successfully!');
    }
  };

  const handleClear = () => {
    setHomeTeam('');
    setAwayTeam('');
    setMatchDate(undefined);
    setFeatureValues({
      last5AvgGoals: 1.5,
      last5WinRate: 0.6,
      rollingAvgGoals: 1.8,
      rollingAvgPossession: 55,
      rollingAvgShots: 12,
      rollingAvgShotsOnTarget: 5,
      rollingAvgPassAccuracy: 85,
      seasonForm: 0.7
    });
    toast.success('Form cleared! Ready for new prediction.');
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Scene3D />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Info Button */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed top-4 right-4 z-50"
        >
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full border-2 border-primary/50 hover:border-primary bg-background/80 backdrop-blur-sm shadow-lg hover:shadow-primary/50 transition-all">
                <Info className="h-6 w-6" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-card/95 backdrop-blur-xl border-2 border-primary/30">
              <DialogHeader>
                <DialogTitle className="text-3xl font-bold text-gradient">Model Information</DialogTitle>
                <DialogDescription className="text-base text-muted-foreground">
                  About the prediction system and development team
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 mt-4">
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <h3 className="text-xl font-semibold mb-3 text-foreground">Company Information</h3>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-semibold text-primary">Company:</span> GASTON SOFTWARE SOLUTION TEC</p>
                      <p><span className="font-semibold text-primary">Project:</span> Quantum Secure Social Network</p>
                      <p><span className="font-semibold text-primary">Trainer:</span> Gaston</p>
                      <p><span className="font-semibold text-primary">Location:</span> Uganda</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <h3 className="text-xl font-semibold mb-3 text-foreground">Contact Details</h3>
                    <div className="space-y-3">
                      <a href="mailto:gastonsoftwaresolutions234@gmail.com" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                        <Mail className="h-4 w-4" />
                        <span>gastonsoftwaresolutions234@gmail.com</span>
                      </a>
                      <a href="https://gastonsoftwaresolutionstec.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                        <Globe className="h-4 w-4" />
                        <span>gastonsoftwaresolutionstec.vercel.app</span>
                      </a>
                      <a href="https://wa.me/256755274944" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                        <Phone className="h-4 w-4" />
                        <span>WhatsApp: +256-755-274944</span>
                      </a>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <h3 className="text-xl font-semibold mb-3 text-foreground">Model Details</h3>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-semibold text-primary">Model Type:</span> Random Forest Classifier</p>
                      <p><span className="font-semibold text-primary">Sport:</span> Football (Soccer)</p>
                      <p><span className="font-semibold text-primary">Version:</span> 1.0</p>
                      <p><span className="font-semibold text-primary">Description:</span> Football match outcome prediction model with rolling features and injury data</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <h3 className="text-xl font-semibold mb-3 text-foreground">Server Configuration</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Server className="h-4 w-4 text-primary" />
                        <div className="flex-1">
                          <label htmlFor="ngrok-url" className="text-sm font-medium mb-1 block">Ngrok Server URL</label>
                          <Input 
                            id="ngrok-url"
                            type="text"
                            placeholder="https://your-ngrok-url.ngrok.io"
                            value={ngrokUrl}
                            onChange={(e) => setNgrokUrl(e.target.value)}
                            className="w-full bg-background/50 border-primary/30"
                          />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          onClick={() => {
                            if (ngrokUrl) {
                              toast.success('Ngrok URL saved successfully');
                              localStorage.setItem('ngrokServerUrl', ngrokUrl);
                            } else {
                              toast.error('Please enter a valid Ngrok URL');
                            }
                          }}
                          className="w-1/2"
                        >
                          Save URL
                        </Button>
                        <Button 
                          size="sm" 
                          variant="secondary"
                          onClick={async () => {
                            const url = localStorage.getItem('ngrokServerUrl');
                            if (!url) {
                              toast.error('Server URL not configured. Please save a valid URL first.');
                              return;
                            }
                            
                            try {
                              toast.loading('Testing connection to server...');
                              // Use the /test endpoint for connection testing
                              const response = await fetch(`${url}/test`);
                              
                              if (response.ok) {
                                const text = await response.text();
                                toast.dismiss();
                                toast.success('Successfully connected to server!');
                              } else {
                                toast.dismiss();
                                toast.error(`Connection failed: ${response.statusText}`);
                              }
                            } catch (error) {
                              toast.dismiss();
                              toast.error(`Connection error: ${error instanceof Error ? error.message : 'Unknown error'}`);
                            }
                          }}
                          className="w-1/2"
                        >
                          Test Connection
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          {/* Football Icon at Top Center */}
          <div className="flex justify-center mb-6">
            <img 
              src="/qfootball.ico" 
              alt="Football Icon" 
              className="w-16 h-16 object-contain animate-bounce"
              style={{ filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.3))' }}
            />
          </div>
          <h1 className="text-6xl font-bold mb-4 text-gradient animate-float">
            Advanced Quantum Computing for Premier League Predictions
          </h1>
          <p className="text-xl text-muted-foreground">
            Advanced Quantum Computing for Premier League Predictions
          </p>
        </motion.div>

        {/* Team Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12 max-w-4xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-2">
              <label className="text-lg font-semibold text-foreground">Home Team</label>
              <Select value={homeTeam} onValueChange={setHomeTeam}>
                <SelectTrigger className="w-full bg-card/50 border-2 border-primary/30 hover:border-primary transition-all">
                  <SelectValue placeholder="Select home team" />
                </SelectTrigger>
                <SelectContent className="max-h-[300px] bg-card border-primary/30">
                  {footballTeams.map((team) => (
                    <SelectItem key={team} value={team} className="cursor-pointer hover:bg-primary/20">
                      {team}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-lg font-semibold text-foreground">Away Team</label>
              <Select value={awayTeam} onValueChange={setAwayTeam}>
                <SelectTrigger className="w-full bg-card/50 border-2 border-primary/30 hover:border-primary transition-all">
                  <SelectValue placeholder="Select away team" />
                </SelectTrigger>
                <SelectContent className="max-h-[300px] bg-card border-primary/30">
                  {footballTeams.map((team) => (
                    <SelectItem key={team} value={team} className="cursor-pointer hover:bg-primary/20">
                      {team}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </motion.div>

        {/* Match Date and Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12 max-w-4xl mx-auto space-y-8"
        >
          <div className="flex justify-center">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-80 justify-start text-left font-normal border-2 hover:border-primary transition-all"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {matchDate ? format(matchDate, 'PPP') : <span>Pick a match date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={matchDate}
                  onSelect={setMatchDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <FeatureInputs values={featureValues} onChange={setFeatureValues} />
        </motion.div>

        {/* Predict Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center mb-12"
        >
          <Button
            onClick={handlePredict}
            disabled={loading}
            size="lg"
            className="text-xl px-12 py-6 bg-primary hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/50 animate-pulse-glow"
          >
            {loading ? (
              <>
                <Sparkles className="mr-2 h-6 w-6 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-6 w-6" />
                Predict Match Outcome
              </>
            )}
          </Button>
        </motion.div>

        {/* Prediction Results */}
        {prediction && homeTeam && awayTeam && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center gap-6 max-w-4xl mx-auto"
          >
            <PredictionDisplay
              result={prediction}
              homeTeam={homeTeam}
              awayTeam={awayTeam}
            />
            <Button
              onClick={handleClear}
              variant="outline"
              size="lg"
              className="text-lg px-8 py-4 border-2 border-primary/50 hover:border-primary hover:bg-primary/10 transition-all shadow-lg hover:shadow-primary/30"
            >
              Clear & Make New Prediction
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Index;
