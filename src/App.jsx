import { lazy, Suspense, useEffect } from 'react';
import { retryImport } from './lib/lazyRetry';

// Pages load with a retry and one guarded reload, so an update shipping
// while the app is open never strands a screen on a missing chunk.
const lazyPage = (factory) => lazy(() => retryImport(factory));
import { Route, Routes, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { App as CapApp } from '@capacitor/app';
import { useTheme } from './hooks/useTheme';
import { isNative } from './lib/native';
import { Spinner } from './components/ui';
import BottomNav from './components/BottomNav';
import ApkBanner from './components/ApkBanner';
import AppLock from './components/AppLock';
import AlarmSetupPrompt from './components/AlarmSetupPrompt';
import PushupDueBanner from './components/PushupDueBanner';
import FocusPill from './components/FocusPill';
import Home from './pages/Home';
import LiveWork from './pages/LiveWork';
import Office from './pages/Office';
import OfficeChat from './pages/OfficeChat';
import OfficeMeet from './pages/OfficeMeet';
import OfficeManagers from './pages/OfficeManagers';
import BoardDirectors from './pages/BoardDirectors';
import { useReminders } from './hooks/useReminders';
import { useAuth } from './hooks/useAuth';
import { useStore } from './hooks/useStore';
import { startUpdates } from './lib/liveUpdate';

const Gym = lazyPage(() => import('./pages/Gym'));
const GymSession = lazyPage(() => import('./pages/GymSession'));
const GymHistory = lazyPage(() => import('./pages/GymHistory'));
const GymLibrary = lazyPage(() => import('./pages/GymLibrary'));
const GymDashboard = lazyPage(() => import('./pages/GymDashboard'));
const GymOnline = lazyPage(() => import('./pages/GymOnline'));
const GymTraining = lazyPage(() => import('./pages/GymTraining'));
const GymKegel = lazyPage(() => import('./pages/GymKegel'));
const PushupAlarm = lazyPage(() => import('./pages/PushupAlarm'));
const Focus = lazyPage(() => import('./pages/Focus'));
const ReadingLibrary = lazyPage(() => import('./pages/ReadingLibrary'));
const ReadingStory = lazyPage(() => import('./pages/ReadingStory'));
const TrainingHub = lazyPage(() => import('./pages/TrainingHub'));
const GymProgram = lazyPage(() => import('./pages/GymProgram'));
const Food = lazyPage(() => import('./pages/Food'));
const FoodDatabasePage = lazyPage(() => import('./pages/FoodDatabasePage'));
const Prayer = lazyPage(() => import('./pages/Prayer'));
const Quran = lazyPage(() => import('./pages/Quran'));
const QuranSurah = lazyPage(() => import('./pages/QuranSurah'));
const Azkar = lazyPage(() => import('./pages/Azkar'));
const Social = lazyPage(() => import('./pages/Social'));
const English = lazyPage(() => import('./pages/English'));
const Settings = lazyPage(() => import('./pages/Settings'));
const SignIn = lazyPage(() => import('./pages/SignIn'));
const Dashboard = lazyPage(() => import('./pages/Dashboard'));
const Weight = lazyPage(() => import('./pages/Weight'));
const Tasks = lazyPage(() => import('./pages/Tasks'));
const Watch = lazyPage(() => import('./pages/Watch'));
const AdminContent = lazyPage(() => import('./pages/AdminContent'));
const ShadowVideoPage = lazyPage(() => import('./pages/ShadowVideoPage'));
const ShadowStoryPage = lazyPage(() => import('./pages/ShadowStoryPage'));
const ShadowLessonPage = lazyPage(() => import('./pages/ShadowLessonPage'));

/** Android hardware back: history first, then leave the app from the home screen. */

/** Tapping a push-up alarm notification lands on the camera challenge. */
function usePushupAlarmDeepLink() {
  const navigate = useNavigate();
  useEffect(() => {
    if (!isNative) return undefined;
    let sub;
    (async () => {
      try {
        const { LocalNotifications } = await import('@capacitor/local-notifications');
        sub = await LocalNotifications.addListener('localNotificationActionPerformed', ({ notification }) => {
          if (notification?.extra?.kind === 'pushup') navigate('/gym/pushup-alarm', { state: { ring: true } });
        });
      } catch { /* web or an older native shell */ }
    })();
    return () => { sub?.remove?.(); };
  }, [navigate]);
}

function useNativeBackButton() {
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    if (!isNative) return undefined;
    const sub = CapApp.addListener('backButton', () => {
      if (location.pathname === '/') CapApp.exitApp();
      else navigate(-1);
    });
    return () => {
      sub.then((h) => h.remove());
    };
  }, [navigate, location.pathname]);
}

export default function App() {
  useEffect(() => {
    let stop;
    import('./lib/aiFoodJobs').then((m) => { stop = m.startAiFoodJobRunner(); });
    import('./lib/boardNotify').then((m) => m.startBoardNotifications());
    return () => stop?.();
  }, []);
  useTheme();
  useNativeBackButton();
  usePushupAlarmDeepLink();
  useReminders();
  useEffect(() => {
    startUpdates();
  }, []);
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  const { user, loading, cloudEnabled } = useAuth();
  const [device] = useStore('device', {});
  // A workout in progress and the sign-in screen own the whole screen.
  const hideNav = location.pathname === '/gym/session' || location.pathname === '/signin' || location.pathname === '/live-work';
  // First open: ask to sign in or register, unless the person chose to carry
  // on without an account.
  if (cloudEnabled && !loading && !user && !device.authSkipped && location.pathname !== '/signin') {
    return <Navigate to="/signin" replace />;
  }

  return (
    <>
      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gym" element={<Gym />} />
          <Route path="/gym/session" element={<GymSession />} />
          <Route path="/gym/history" element={<GymHistory />} />
          <Route path="/gym/library" element={<GymLibrary />} />
          <Route path="/gym/dashboard" element={<GymDashboard />} />
          <Route path="/gym/online" element={<GymOnline />} />
          <Route path="/gym/online/machine/:id" element={<GymTraining kind="machine" />} />
          <Route path="/gym/online/routine/:id" element={<GymTraining kind="routine" />} />
          <Route path="/gym/kegel" element={<GymKegel />} />
          <Route path="/gym/pushup-alarm" element={<PushupAlarm />} />
          <Route path="/focus" element={<Focus />} />
          <Route path="/training" element={<TrainingHub />} />
          <Route path="/english/reading" element={<ReadingLibrary />} />
          <Route path="/english/reading/:id" element={<ReadingStory />} />
          <Route path="/gym/program" element={<GymProgram />} />
          <Route path="/food" element={<Food />} />
          <Route path="/food/database" element={<FoodDatabasePage />} />
          <Route path="/prayer" element={<Prayer />} />
          <Route path="/prayer/quran" element={<Quran />} />
          <Route path="/prayer/quran/:id" element={<QuranSurah />} />
          <Route path="/prayer/azkar" element={<Azkar />} />
          <Route path="/prayer/azkar/:id" element={<Azkar />} />
          <Route path="/social" element={<Social />} />
          <Route path="/english" element={<English />} />
          <Route path="/english/video/:key" element={<ShadowVideoPage />} />
          <Route path="/english/story/:id" element={<ShadowStoryPage />} />
          <Route path="/english/lesson/:exerciseId" element={<ShadowLessonPage />} />
          <Route path="/live-work" element={<LiveWork />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/weight" element={<Weight />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/watch" element={<Watch />} />
          <Route path="/admin/content" element={<AdminContent />} />
          <Route path="/office" element={<Office />} />
          <Route path="/office/chat" element={<OfficeChat />} />
          <Route path="/office/meet" element={<OfficeMeet />} />
          <Route path="/office/managers" element={<OfficeManagers />} />
          <Route path="/office/board" element={<BoardDirectors />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      {!hideNav && <BottomNav />}
      <ApkBanner lifted={!hideNav} />
      <AppLock />
      <AlarmSetupPrompt />
      <PushupDueBanner />
      <FocusPill />
    </>
  );
}
