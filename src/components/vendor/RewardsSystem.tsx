import { useState } from 'react';
import { useVendor } from '@/contexts/VendorContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Gift, 
  Star, 
  Trophy, 
  Target, 
  Award, 
  TrendingUp,
  Clock,
  CheckCircle,
  Zap,
  Crown,
  Medal
} from 'lucide-react';

const RewardsSystem = () => {
  const { vendor, rewards, redeemReward, isLoading } = useVendor();
  const [activeTab, setActiveTab] = useState('overview');

  if (!vendor) return null;

  const currentLevel = vendor.rewards.level;
  const currentPoints = vendor.rewards.points;
  const badges = vendor.rewards.badges;

  // Level thresholds
  const levelThresholds = {
    bronze: { min: 0, max: 500, color: 'bg-amber-500', icon: Medal },
    silver: { min: 500, max: 1500, color: 'bg-gray-400', icon: Award },
    gold: { min: 1500, max: 3000, color: 'bg-yellow-500', icon: Trophy },
    platinum: { min: 3000, max: Infinity, color: 'bg-purple-500', icon: Crown }
  };

  const getCurrentLevelInfo = () => {
    const level = levelThresholds[currentLevel];
    const nextLevel = Object.keys(levelThresholds).find(
      (lvl, index) => Object.keys(levelThresholds)[index + 1] === currentLevel
    );
    
    const progress = Math.min(
      ((currentPoints - level.min) / (level.max - level.min)) * 100,
      100
    );

    return {
      ...level,
      progress,
      nextLevel,
      pointsToNext: level.max - currentPoints
    };
  };

  const levelInfo = getCurrentLevelInfo();

  const availableRewards = [
    {
      id: '1',
      type: 'discount',
      title: 'Commission Discount',
      description: '5% commission discount for next month',
      cost: 500,
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      id: '2',
      type: 'badge',
      title: 'Featured Badge',
      description: 'Get featured on homepage for a week',
      cost: 1000,
      icon: Star,
      color: 'text-yellow-600'
    },
    {
      id: '3',
      type: 'bonus',
      title: 'Priority Support',
      description: 'Priority customer support for 30 days',
      cost: 750,
      icon: Zap,
      color: 'text-blue-600'
    },
    {
      id: '4',
      type: 'discount',
      title: 'Premium Listing',
      description: 'Premium listing placement for 2 weeks',
      cost: 1200,
      icon: Crown,
      color: 'text-purple-600'
    }
  ];

  const recentRewards = rewards.slice(0, 5);
  const earnedRewards = rewards.filter(r => r.status === 'earned');
  const redeemedRewards = rewards.filter(r => r.status === 'redeemed');

  const handleRedeemReward = async (rewardId: string) => {
    try {
      await redeemReward(rewardId);
    } catch (error) {
      console.error('Failed to redeem reward:', error);
    }
  };

  const getRewardIcon = (type: string) => {
    switch (type) {
      case 'points':
        return <Star className="h-4 w-4 text-yellow-500" />;
      case 'discount':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'badge':
        return <Award className="h-4 w-4 text-blue-500" />;
      case 'bonus':
        return <Gift className="h-4 w-4 text-purple-500" />;
      default:
        return <Gift className="h-4 w-4 text-gray-500" />;
    }
  };

  const getBadgeInfo = (badge: string) => {
    const badgeMap: { [key: string]: { name: string; description: string; icon: any; color: string } } = {
      'top_seller': {
        name: 'Top Seller',
        description: 'Achieved 50+ bookings',
        icon: Trophy,
        color: 'text-yellow-600'
      },
      'verified_artisan': {
        name: 'Verified Artisan',
        description: 'Business verification completed',
        icon: CheckCircle,
        color: 'text-green-600'
      },
      'customer_favorite': {
        name: 'Customer Favorite',
        description: '4.5+ average rating',
        icon: Star,
        color: 'text-blue-600'
      },
      'early_adopter': {
        name: 'Early Adopter',
        description: 'Joined in first month',
        icon: Zap,
        color: 'text-purple-600'
      }
    };
    return badgeMap[badge] || { name: badge, description: 'Achievement badge', icon: Award, color: 'text-gray-600' };
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Gift className="h-5 w-5" />
          <span>Rewards & Achievements</span>
        </CardTitle>
        <CardDescription>
          Earn points and unlock rewards for your business growth
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
            <TabsTrigger value="badges">Badges</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            {/* Current Level */}
            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${levelInfo.color} bg-opacity-20`}>
                    <levelInfo.icon className={`h-6 w-6 ${levelInfo.color}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold capitalize">{currentLevel} Level</h3>
                    <p className="text-sm text-muted-foreground">{currentPoints} points</p>
                  </div>
                </div>
                <Badge variant="outline" className="capitalize">
                  {currentLevel}
                </Badge>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress to next level</span>
                  <span>{levelInfo.pointsToNext} points to go</span>
                </div>
                <Progress value={levelInfo.progress} className="h-2" />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 border rounded-lg text-center">
                <p className="text-2xl font-bold text-yellow-600">{currentPoints}</p>
                <p className="text-sm text-muted-foreground">Total Points</p>
              </div>
              <div className="p-3 border rounded-lg text-center">
                <p className="text-2xl font-bold text-blue-600">{badges.length}</p>
                <p className="text-sm text-muted-foreground">Badges Earned</p>
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h3 className="font-semibold mb-3">Recent Activity</h3>
              <div className="space-y-2">
                {recentRewards.map((reward) => (
                  <div key={reward.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      {getRewardIcon(reward.type)}
                      <div>
                        <p className="font-medium text-sm">{reward.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(reward.earnedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        {reward.type === 'points' ? '+' : ''}{reward.amount}
                        {reward.type === 'points' ? ' pts' : reward.type === 'discount' ? '%' : ''}
                      </p>
                      <Badge variant={reward.status === 'earned' ? 'default' : 'secondary'} className="text-xs">
                        {reward.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="rewards" className="space-y-4">
            <div>
              <h3 className="font-semibold mb-3">Available Rewards</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {availableRewards.map((reward) => (
                  <div key={reward.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-full bg-gray-100">
                          <reward.icon className={`h-5 w-5 ${reward.color}`} />
                        </div>
                        <div>
                          <h4 className="font-semibold">{reward.title}</h4>
                          <p className="text-sm text-muted-foreground">{reward.description}</p>
                        </div>
                      </div>
                      <Badge variant="outline">{reward.cost} pts</Badge>
                    </div>
                    <Button 
                      size="sm" 
                      className="w-full"
                      disabled={currentPoints < reward.cost || isLoading}
                      onClick={() => handleRedeemReward(reward.id)}
                    >
                      {currentPoints < reward.cost ? 'Insufficient Points' : 'Redeem'}
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Reward History */}
            <div>
              <h3 className="font-semibold mb-3">Reward History</h3>
              <div className="space-y-2">
                {[...earnedRewards, ...redeemedRewards].map((reward) => (
                  <div key={reward.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      {getRewardIcon(reward.type)}
                      <div>
                        <p className="font-medium text-sm">{reward.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {reward.status === 'earned' ? 'Earned' : 'Redeemed'}: {new Date(reward.earnedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        {reward.type === 'points' ? '+' : ''}{reward.amount}
                        {reward.type === 'points' ? ' pts' : reward.type === 'discount' ? '%' : ''}
                      </p>
                      <Badge variant={reward.status === 'earned' ? 'default' : 'secondary'} className="text-xs">
                        {reward.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="badges" className="space-y-4">
            <div>
              <h3 className="font-semibold mb-3">Your Badges</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {badges.map((badge) => {
                  const badgeInfo = getBadgeInfo(badge);
                  return (
                    <div key={badge} className="p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-full bg-gray-100">
                          <badgeInfo.icon className={`h-6 w-6 ${badgeInfo.color}`} />
                        </div>
                        <div>
                          <h4 className="font-semibold">{badgeInfo.name}</h4>
                          <p className="text-sm text-muted-foreground">{badgeInfo.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Available Badges */}
            <div>
              <h3 className="font-semibold mb-3">Available Badges</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    name: 'Super Seller',
                    description: 'Achieve 100+ bookings',
                    icon: Trophy,
                    color: 'text-yellow-600',
                    progress: Math.min((vendor.totalBookings / 100) * 100, 100)
                  },
                  {
                    name: 'Perfect Rating',
                    description: 'Maintain 5.0 rating for 30 days',
                    icon: Star,
                    color: 'text-yellow-600',
                    progress: vendor.rating >= 5 ? 100 : (vendor.rating / 5) * 100
                  },
                  {
                    name: 'Loyal Vendor',
                    description: 'Active for 6+ months',
                    icon: Clock,
                    color: 'text-blue-600',
                    progress: 100 // Assuming they're active
                  }
                ].map((badge, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="p-2 rounded-full bg-gray-100">
                        <badge.icon className={`h-6 w-6 ${badge.color}`} />
                      </div>
                      <div>
                        <h4 className="font-semibold">{badge.name}</h4>
                        <p className="text-sm text-muted-foreground">{badge.description}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{badge.progress.toFixed(0)}%</span>
                      </div>
                      <Progress value={badge.progress} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default RewardsSystem;
