import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import PageTransition from '../components/layout/PageTransition';
import SectionReveal from '../components/ui/SectionReveal';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { HiUser, HiCalendar, HiCreditCard, HiStar, HiChartBar, HiGift } from 'react-icons/hi';

export default function DashboardPage() {
  const { user, isAuthenticated } = useSelector((s) => s.auth);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <PageTransition>
      <section className="pt-28 pb-20 bg-black min-h-screen noise-overlay">
        <div className="container-titan">
          {/* Welcome Header */}
          <SectionReveal>
            <div className="flex items-center justify-between mb-10">
              <div>
                <h1 className="font-display text-4xl md:text-5xl tracking-wider">
                  WELCOME, {user?.name?.toUpperCase() || 'TITAN'}
                </h1>
                <p className="text-gray-400 font-body mt-1">
                  Your personal dashboard
                </p>
              </div>
              <Badge variant="gold">
                {user?.membership || 'Free'} Member
              </Badge>
            </div>
          </SectionReveal>

          {/* Stats Grid */}
          <SectionReveal delay={0.1}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {[
                { label: 'Workouts This Month', value: '12', icon: HiChartBar, color: 'text-blue-400' },
                { label: 'Upcoming Sessions', value: '3', icon: HiCalendar, color: 'text-green-400' },
                { label: 'Referral Credits', value: '₹500', icon: HiGift, color: 'text-titan-gold' },
                { label: 'Days Active', value: '45', icon: HiStar, color: 'text-purple-400' },
              ].map((stat) => (
                <Card key={stat.label} className="p-5 text-center" hover={false}>
                  <stat.icon className={`h-8 w-8 mx-auto mb-2 ${stat.color}`} />
                  <p className="font-mono text-3xl font-bold text-white">{stat.value}</p>
                  <p className="font-heading text-xs uppercase tracking-wider text-gray-400 mt-1">{stat.label}</p>
                </Card>
              ))}
            </div>
          </SectionReveal>

          {/* Dashboard Cards */}
          <SectionReveal delay={0.2}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Profile */}
              <Card className="p-6" hover={false}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-titan-silver/30 to-gray-700 flex items-center justify-center">
                    <HiUser className="h-8 w-8 text-titan-silver" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white">{user?.name}</h3>
                    <p className="text-gray-400 text-sm">{user?.email}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full">Edit Profile</Button>
              </Card>

              {/* Upcoming Bookings */}
              <Card className="p-6" hover={false}>
                <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white mb-4">
                  <HiCalendar className="inline h-5 w-5 mr-2 text-titan-silver" />
                  Upcoming Sessions
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                    <div>
                      <p className="font-heading text-sm text-white">Personal Training</p>
                      <p className="text-gray-400 text-xs">Tomorrow, 10:00 AM</p>
                    </div>
                    <Badge variant="success">Confirmed</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                    <div>
                      <p className="font-heading text-sm text-white">Group HIIT</p>
                      <p className="text-gray-400 text-xs">Wed, 06:00 PM</p>
                    </div>
                    <Badge variant="silver">Scheduled</Badge>
                  </div>
                </div>
              </Card>

              {/* Membership */}
              <Card className="p-6" hover={false}>
                <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white mb-4">
                  <HiCreditCard className="inline h-5 w-5 mr-2 text-titan-silver" />
                  Membership
                </h3>
                <div className="p-4 rounded-lg bg-titan-gold/10 border border-titan-gold/30 mb-4">
                  <p className="font-display text-2xl tracking-wider text-titan-gold">
                    {user?.membership || 'FREE'}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">Active until Dec 2026</p>
                </div>
                <Button variant="gold" size="sm" className="w-full">Upgrade Plan</Button>
              </Card>

              {/* Referrals */}
              <Card className="p-6" hover={false}>
                <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white mb-4">
                  <HiGift className="inline h-5 w-5 mr-2 text-titan-gold" />
                  Referral Program
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  Share your code and earn 10% off for every friend who joins!
                </p>
                <div className="p-3 rounded-lg bg-white/5 border border-gray-600 text-center mb-4">
                  <p className="font-mono text-lg font-bold text-titan-silver tracking-widest">
                    {user?.referralCode || 'TITAN-XXXX'}
                  </p>
                </div>
                <Button variant="outline" size="sm" className="w-full">Copy Code</Button>
              </Card>

              {/* Progress */}
              <Card className="p-6 md:col-span-2" hover={false}>
                <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white mb-4">
                  <HiChartBar className="inline h-5 w-5 mr-2 text-titan-silver" />
                  Fitness Progress
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Weight', value: '72 kg', change: '-3 kg', good: true },
                    { label: 'Body Fat', value: '18%', change: '-2%', good: true },
                    { label: 'Muscle Mass', value: '58 kg', change: '+2 kg', good: true },
                  ].map((m) => (
                    <div key={m.label} className="text-center p-4 rounded-lg bg-white/5">
                      <p className="font-mono text-2xl font-bold text-white">{m.value}</p>
                      <p className="text-xs text-gray-400 mt-1">{m.label}</p>
                      <p className={`text-xs mt-1 ${m.good ? 'text-success' : 'text-danger'}`}>{m.change}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </SectionReveal>
        </div>
      </section>
    </PageTransition>
  );
}
