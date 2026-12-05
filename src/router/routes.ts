import type { RouteRecordRaw, RouterScrollBehavior } from 'vue-router';
import IndexView from '@/pages/Index.vue';

// PAGE TRANSITION DURATION, HAS TO MATCH .fade-leave-active IN base.css
const PAGE_TRANSITION_DURATION = 200;

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: IndexView,
    meta: { title: 'Earn Games' }
  },
  // GAMES
  {
    path: '/gameList',
    name: 'gameList',
    component: () => import('../pages/Game/GameList.vue'),
    meta: { title: 'Games' }
  },
  {
    path: '/gamePage/:id?',
    name: 'gamePage',
    redirect: to => ({ name: 'gameAbout', params: { id: to.params.id } }),
    component: () => import('../pages/Game/GamePage.vue'),
    meta: { title: 'Game' },
    children: [
      {
        path: '/gameAbout/:id?',
        name: 'gameAbout',
        component: () => import('../pages/Game/About.vue'),
      },
      {
        path: '/gameReview/:id?',
        name: 'gameReview',
        component: () => import('../pages/Game/Review.vue'),
      }
    ]
  },
  // NFT MARKET
  {
    path: '/NFTItem/:id?',
    name: 'NFTItem',
    component: () => import('../pages/NFTMarket/NFTItem.vue'),
    meta: { title: 'NFT' }
  },
  {
    path: '/NFTMarket',
    name: 'NFTMarket',
    component: () => import('../pages/NFTMarket/NFTMarket.vue'),
    meta: { title: 'NFT Market' }
  },
  // BLOG AND NEWS
  {
    path: '/streamList',
    name: 'streamList',
    component: () => import('../pages/BlogNews/StreamList.vue'),
    meta: { title: 'News' }
  },
  {
    path: '/streamPage/:id?',
    name: 'streamPage',
    component: () => import('../pages/BlogNews/StreamPage.vue'),
    meta: { title: 'Stream' }
  },
  {
    path: '/comments',
    name: 'comments',
    component: () => import('../pages/Comments.vue'),
    meta: { title: 'Comments' }
  },
  {
    path: '/donate',
    name: 'donate',
    component: () => import('../pages/BlogNews/Donate.vue'),
    meta: { title: 'Donate' }
  },
  // AMBASSADORS
  {
    path: '/ambassadors',
    name: 'ambassadors',
    component: () => import('../pages/Ambassadors.vue'),
    meta: { title: 'Ambassadors' }
  },
  {
    path: '/becomeAmbassador',
    name: 'becomeAmbassador',
    component: () => import('../pages/BecomeAmbassador/AmbassadorPage.vue'),
    meta: { title: 'Become an ambassador' }
  },
  // PROFILE
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../pages/Profile/Index.vue'),
    redirect: '/profile/blogAndNews',
    meta: { title: 'Profile' },
    children: [
      {
        path: '/profile/tournaments',
        name: 'p-tournaments',
        component: () => import('../pages/Profile/Tournaments.vue'),
      },
      {
        path: '/profile/blogAndNews',
        name: 'blogAndNews',
        component: () => import('../pages/Profile/BlogAndNews.vue'),
      },
      {
        path: '/profile/wallet',
        name: 'wallet',
        component: () => import('../pages/Profile/Wallet.vue'),
      },
    ],
  },
  {
    path: '/profile/subWallet',
    name: 'sub-wallet',
    component: () => import('../pages/Profile/SubWallet.vue'),
    redirect: '/profile/fixStaking',
    meta: { title: 'Wallet' },
    children: [
      {
        path: '/profile/fixStaking',
        name: 'fixStaking',
        component: () => import('../pages/Profile/FixStaiking.vue')
      },
      {
        path: '/profile/defiStaking',
        name: 'defiStaking',
        component: () => import('../pages/Profile/DefiStaiking.vue')
      },
      {
        path: '/profile/launchpad',
        name: 'p-launchpad',
        component: () => import('../pages/Profile/Launcpad.vue')
      }
    ]
  },
  // ORIGINAL URLS OF THE STAKING SECTIONS
  {
    path: '/profile/fixStaiking',
    redirect: '/profile/fixStaking',
  },
  {
    path: '/profile/defiStaiking',
    redirect: '/profile/defiStaking',
  },
  {
    path: '/profile/settings',
    name: 'settings',
    component: () => import('../pages/Settings/SettingsPage.vue'),
    redirect: '/profile/settings/MyProfile',
    meta: { title: 'Settings' },
    children: [
      {
        path: '/profile/settings/MyProfile',
        name: 'MyProfileSettings',
        component: () => import('../components/Singular/Settings/MyProfile.vue'),
      },
      {
        path: '/profile/settings/security',
        name: 'securitySettings',
        component: () => import('../components/Singular/Settings/Security.vue'),
      },
      {
        path: '/profile/settings/verification',
        name: 'verificationSettings',
        component: () => import('../components/Singular/Settings/Verification.vue'),
      },
      {
        path: '/profile/settings/settings',
        name: 'settingsSettings',
        component: () => import('../components/Singular/Settings/Settings.vue'),
      }
    ],
  },
  // WALLET
  {
    path: '/connectWallet',
    name: 'connectWallet',
    component: () => import('../pages/ConnectWallet/ConnectWalletPage.vue'),
    meta: { title: 'Connect wallet' }
  },
  {
    path: '/deposit',
    name: 'deposit',
    component: () => import('../pages/Upload/Deposit.vue'),
    meta: { title: 'Deposit' }
  },
  // CONTENT UPLOADING
  {
    path: '/upload',
    name: 'upload',
    component: () => import('../pages/Upload/Index.vue'),
    meta: { title: 'Content uploading' }
  },
  {
    path: '/upload/verification',
    name: 'verification',
    component: () => import('../pages/Upload/Verification.vue'),
    meta: { title: 'Verification' }
  },
  // TOURNAMENTS
  {
    path: '/tournaments',
    name: 'tournaments',
    component: () => import('../pages/Tournaments/TournamentsPage.vue'),
    meta: { title: 'Tournaments' }
  },
  {
    path: '/tournaments/game',
    name: 'tournaments-redirect',
    redirect: '/tournaments',
  },
  {
    path: '/tournaments/game/:id',
    name: 'tournamentGame',
    component: () => import('../pages/Tournaments/TournamentsGamePage.vue'),
    meta: { title: 'Tournament' }
  },
  // LEADERBOARD
  {
    path: '/leaderboard',
    name: 'leaderboard',
    component: () => import('../pages/Leaderboard/LeaderboadPage.vue'),
    redirect: '/leaderboard/profile',
    meta: { title: 'Leaderboard' },
    children: [
      {
        path: '/leaderboard/profile',
        name: 'leaderboardProfile',
        component: () => import('../components/Singular/Leaderboard/Profile.vue'),
      },
      {
        path: '/leaderboard/statistics',
        name: 'leaderboardStatistics',
        component: () => import('../components/Singular/Leaderboard/Statistics.vue'),
      },
      {
        path: '/leaderboard/guild',
        name: 'leaderboardGuild',
        component: () => import('../components/Singular/Leaderboard/Guild.vue'),
      },
      {
        path: '/leaderboard/nft',
        name: 'leaderboardNFT',
        component: () => import('../components/Singular/Leaderboard/NFT.vue'),
      },
      {
        path: '/leaderboard/achievements',
        name: 'leaderboardAchievements',
        component: () => import('../components/Singular/Leaderboard/Achivements.vue'),
      },
    ],
  },
  // GUILDS
  {
    path: '/JoinGuild',
    name: 'JoinGuild',
    component: () => import('../pages/JoinGuild/JoinGuildPage.vue'),
    redirect: '/JoinGuild/1',
    meta: { title: 'Join a guild' },
    children: [
      {
        path: '/JoinGuild/1',
        name: 'FirstJoin',
        meta: { step: 1 },
        component: () => import('../components/Singular/JoinGuild/FirstJoin.vue'),
      },
      {
        path: '/JoinGuild/2',
        name: 'SecondJoin',
        meta: { step: 2 },
        component: () => import('../components/Singular/JoinGuild/SecondJoin.vue'),
      },
      {
        path: '/JoinGuild/3',
        name: 'ThirdJoin',
        meta: { step: 3 },
        component: () => import('../components/Singular/JoinGuild/ThirdJoin.vue'),
      },
      {
        path: '/JoinGuild/4',
        name: 'FourthJoin',
        meta: { step: 4 },
        component: () => import('../components/Singular/JoinGuild/FourthJoin.vue'),
      }
    ],
  },
  {
    path: '/FormGuild',
    name: 'FormGuild',
    component: () => import('../pages/FormGuild/FormGuildPage.vue'),
    redirect: '/FormGuild/1',
    meta: { title: 'Form a guild' },
    children: [
      {
        path: '/FormGuild/1',
        name: 'FirstForm',
        meta: { step: 1 },
        component: () => import('../components/Singular/FormGuild/FirstForm.vue'),
      },
      {
        path: '/FormGuild/2',
        name: 'SecondForm',
        meta: { step: 2 },
        component: () => import('../components/Singular/FormGuild/SecondForm.vue'),
      },
      {
        path: '/FormGuild/3',
        name: 'ThirdForm',
        meta: { step: 3 },
        component: () => import('../components/Singular/FormGuild/ThirdForm.vue'),
      },
      {
        path: '/FormGuild/4',
        name: 'FourthForm',
        meta: { step: 4 },
        component: () => import('../components/Singular/FormGuild/FourthForm.vue'),
      },
      {
        path: '/FormGuild/5',
        name: 'FifthForm',
        meta: { step: 5 },
        component: () => import('../components/Singular/FormGuild/FifthForm.vue'),
      }
    ],
  },
  // LAUNCHPAD
  {
    path: '/Launchpad',
    name: 'Launchpad',
    component: () => import('../pages/Launchpad/LaunchpadPage.vue'),
    meta: { title: 'Launchpad' }
  },
  {
    path: '/Launchpad/AllProjects',
    name: 'AllProjects',
    component: () => import('../pages/Launchpad/AllProjectsPage.vue'),
    meta: { title: 'All projects' }
  },
  {
    path: '/Launchpad/ProjectPage',
    name: 'ProjectPageRedirect',
    redirect: '/Launchpad',
  },
  {
    path: '/Launchpad/ProjectPage/:id',
    name: 'ProjectPage',
    component: () => import('../pages/Launchpad/ProjectPage.vue'),
    meta: { title: 'Project' }
  },
  // ACADEMY
  {
    path: '/academy',
    name: 'academy',
    component: () => import('../pages/Academy/AcademyPage.vue'),
    meta: { title: 'Academy' }
  },
  {
    path: '/courses',
    redirect: '/academy',
  },
  {
    path: '/courses/creativeTraining',
    name: 'creativeTraining',
    component: () => import('../pages/Courses/CreativeTraining.vue'),
    meta: { title: 'Creative training' }
  },
  {
    path: '/courses/gamedevTraining',
    name: 'gamedevTraining',
    component: () => import('../pages/Courses/GamedevTraining.vue'),
    meta: { title: 'Game development training' }
  },
  {
    path: '/courses/gameplayTraining',
    name: 'gameplayTraining',
    component: () => import('../pages/Courses/GameplayTraining.vue'),
    meta: { title: 'Gameplay training' }
  },
  {
    path: '/courses/tradingBasics',
    name: 'tradingBasics',
    component: () => import('../pages/Courses/TradingBasics.vue'),
    meta: { title: 'Trading basics' }
  },
  {
    path: '/courses/web3Basics',
    name: 'web3Basics',
    component: () => import('../pages/Courses/Web3Basics.vue'),
    meta: { title: 'Web 3.0 basics' }
  },
  {
    path: '/courses/web3Developer',
    name: 'web3Developer',
    component: () => import('../pages/Courses/Web3Developer.vue'),
    meta: { title: 'Web 3.0 developer' }
  },
  {
    path: '/joinCourse',
    name: 'joinCourse',
    component: () => import('../pages/JoinCourse/JoinCoursePage.vue'),
    redirect: '/joinCourse/stepOne',
    meta: { title: 'Join a course' },
    children: [
      {
        path: '/joinCourse/stepOne',
        name: 'joinCourseFirst',
        meta: { step: 1 },
        component: () => import('../components/Singular/JoinCourse/FirstJoin.vue'),
      },
      {
        path: '/joinCourse/stepTwo',
        name: 'joinCourseSecond',
        meta: { step: 2 },
        component: () => import('../components/Singular/JoinCourse/SecondJoin.vue'),
      },
      {
        path: '/joinCourse/stepThree',
        name: 'joinCourseThird',
        meta: { step: 3 },
        component: () => import('../components/Singular/JoinCourse/ThirdJoin.vue'),
      },
      {
        path: '/joinCourse/stepFour',
        name: 'joinCourseFourth',
        meta: { step: 4 },
        component: () => import('../components/Singular/JoinCourse/FourthJoin.vue'),
      },
    ],
  },
  // STAKING
  {
    path: '/staking',
    name: 'staking',
    component: () => import('../pages/Staking/Index.vue'),
    redirect: '/staking/fix',
    meta: { title: 'Staking' },
    children: [
      {
        path: '/staking/fix',
        name: 'fix-staking',
        component: () => import('../pages/Staking/FixStaking.vue'),
      },
      {
        path: '/staking/defi',
        name: 'defi-staking',
        component: () => import('../pages/Staking/DefiStaking.vue'),
      },
    ],
  },
  // GOVERNANCE
  {
    path: '/governance',
    name: 'governance',
    component: () => import('../pages/Governance/Index.vue'),
    meta: { title: 'Governance' }
  },
  {
    path: '/vote/:id?',
    name: 'vote',
    component: () => import('../pages/Governance/Vote.vue'),
    meta: { title: 'Vote' }
  },
  // MYSTERY BOX
  {
    path: '/mysteryBox',
    name: 'mysteryBox',
    component: () => import('../pages/MysteryBox/MysteryBoxPage.vue'),
    meta: { title: 'Mystery Box' }
  },
  // CREATIVE STUDIO
  {
    path: '/creativeStudio',
    name: 'creativeStudio',
    component: () => import('../pages/CreativeStudio/Index.vue'),
    redirect: '/creativeStudio/myContent',
    meta: { title: 'Creative Studio' },
    children: [
      {
        path: '/creativeStudio/myContent',
        name: 'myContent',
        component: () => import('@/pages/CreativeStudio/MyContent.vue')
      },
      {
        path: '/creativeStudio/analytics',
        name: 'analytics',
        component: () => import('@/pages/CreativeStudio/Analytics.vue'),
        redirect: '/creativeStudio/review',
        children: [
          {
            path: '/creativeStudio/review',
            name: 'creativeStudioReview',
            component: () => import('@/pages/CreativeStudio/Review.vue'),
          },
          {
            path: '/creativeStudio/content',
            name: 'creativeStudioContent',
            component: () => import('@/pages/CreativeStudio/Content.vue'),
          },
          {
            path: '/creativeStudio/audience',
            name: 'creativeStudioAudience',
            component: () => import('@/pages/CreativeStudio/Audience.vue'),
          }
        ]
      },
      {
        path: '/creativeStudio/monetization',
        name: 'monetization',
        component: () => import('@/pages/CreativeStudio/Monetization.vue')
      },
      {
        path: '/creativeStudio/profileSettings',
        name: 'profileSettings',
        component: () => import('@/pages/CreativeStudio/ProfileSettings.vue')
      },
    ]
  },
  // UNKNOWN ROUTES
  {
    path: '/:pathMatch(.*)*',
    name: 'notFound',
    component: () => import('../pages/NotFound.vue'),
    meta: { title: 'Page not found' }
  },
];

// KEEP SCROLL INSIDE NESTED PAGES, RESTORE IT ON BACK / FORWARD AND START FROM THE TOP OTHERWISE
export const scrollBehavior: RouterScrollBehavior = (to, from, savedPosition) => {
  // LINKS TO A SECTION OF A PAGE
  if (to.hash && to.path === from.path) return { el: to.hash, top: 100, behavior: 'smooth' };

  const isSamePage = from.matched.length > 0 && to.matched[0]?.path === from.matched[0]?.path;
  const isSameParams = JSON.stringify(to.params) === JSON.stringify(from.params);

  if (isSamePage && isSameParams) return false;
  // FIRST PAGE LOAD
  if (!from.matched.length) return savedPosition ?? undefined;

  // WAIT UNTIL THE PREVIOUS PAGE IS HIDDEN
  return new Promise(resolve => {
    setTimeout(() => resolve(savedPosition ?? (to.hash ? { el: to.hash, top: 100 } : { left: 0, top: 0 })), PAGE_TRANSITION_DURATION + 50);
  });
};
