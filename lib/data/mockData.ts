// Mock data for KapanLagi Dashboard
// Based on November 2025 metrics from KAPANLAGI_OPS_METRICS.md

import type {
  DailyMetrics,
  WeeklyMetrics,
  MonthlyMetrics,
  ArticlePerformance,
  CompetitorSpeed
} from './types'

// Daily Operations Dashboard Data
export const dailyMetrics: DailyMetrics = {
  date: '2025-11-14',
  breakingNewsAlerts: 12,
  articlesPublished: 8,
  topStoriesHits: 5,
  captureRate: 62.5, // 5/8 = 62.5%
  avgPublishTime: 12, // minutes (improving, target is <10)
  targetPublishTime: 10,
  qualityScore: 8.2,
  errorRate: 3.5, // percentage
  teamSatisfaction: 7.8,
  firstToPublishCount: 3,
  competitors: [
    {
      name: 'Detik',
      articleTitle: 'Syahrini Announces Pregnancy',
      publishTime: '09:23 AM',
      kapanlagiPublished: true,
      kapanlagiTime: '09:35 AM' // 12 minutes later
    },
    {
      name: 'Kompas',
      articleTitle: 'Agnez Mo Concert Cancelled',
      publishTime: '11:45 AM',
      kapanlagiPublished: true,
      kapanlagiTime: '11:42 AM' // We were first!
    },
    {
      name: 'Liputan6',
      articleTitle: 'Luna Maya Instagram Drama',
      publishTime: '02:15 PM',
      kapanlagiPublished: true,
      kapanlagiTime: '02:24 PM' // 9 minutes later
    }
  ]
}

// Today's article performance
export const todaysArticles: ArticlePerformance[] = [
  {
    title: 'Syahrini Mengumumkan Kehamilan Anak Pertama',
    publishedAt: '2025-11-14T09:35:00',
    inTopStories: true,
    traffic24h: 23400,
    publishSpeed: 12,
    author: 'Dewi Ratna'
  },
  {
    title: 'Agnez Mo Batalkan Konser Jakarta, Ini Alasannya',
    publishedAt: '2025-11-14T11:42:00',
    inTopStories: true,
    traffic24h: 18200,
    publishSpeed: 8, // Under 10 minutes!
    author: 'Ahmad Fauzi'
  },
  {
    title: 'Luna Maya Tanggapi Drama Instagram dengan Ayu Ting Ting',
    publishedAt: '2025-11-14T14:24:00',
    inTopStories: true,
    traffic24h: 15600,
    publishSpeed: 9,
    author: 'Siti Nurhaliza'
  },
  {
    title: 'BTS Jimin Rilis Single Solo Baru "Promise"',
    publishedAt: '2025-11-14T10:15:00',
    inTopStories: true,
    traffic24h: 21100,
    publishSpeed: 7, // Excellent!
    author: 'Dewi Ratna'
  },
  {
    title: 'Raffi Ahmad Beli Mobil Mewah Rp 8 Miliar',
    publishedAt: '2025-11-14T13:50:00',
    inTopStories: true,
    traffic24h: 12800,
    publishSpeed: 15, // Need improvement
    author: 'Ahmad Fauzi'
  },
  {
    title: 'Krisdayanti dan Aurel Hermansyah Berdamai',
    publishedAt: '2025-11-14T15:20:00',
    inTopStories: false, // Published too slow
    traffic24h: 4200,
    publishSpeed: 45, // Way too slow!
    author: 'Siti Nurhaliza'
  },
  {
    title: 'IU Konfirmasi Konser di Jakarta Maret 2026',
    publishedAt: '2025-11-14T16:05:00',
    inTopStories: false,
    traffic24h: 3800,
    publishSpeed: 38,
    author: 'Dewi Ratna'
  },
  {
    title: 'Lesty Kejora Hamil Anak Kedua',
    publishedAt: '2025-11-14T16:45:00',
    inTopStories: false,
    traffic24h: 2900,
    publishSpeed: 52,
    author: 'Ahmad Fauzi'
  }
]

// Weekly Tactical Dashboard Data
export const weeklyMetrics: WeeklyMetrics = {
  weekStart: '2025-11-11',
  weekEnd: '2025-11-17',
  topStoriesCapture: [
    { date: '2025-11-11', captureRate: 45 },
    { date: '2025-11-12', captureRate: 52 },
    { date: '2025-11-13', captureRate: 58 },
    { date: '2025-11-14', captureRate: 62.5 },
    { date: '2025-11-15', captureRate: 0 }, // Future
    { date: '2025-11-16', captureRate: 0 },
    { date: '2025-11-17', captureRate: 0 }
  ],
  avgPublishTime: [
    { date: '2025-11-11', avgMinutes: 18 },
    { date: '2025-11-12', avgMinutes: 15 },
    { date: '2025-11-13', avgMinutes: 14 },
    { date: '2025-11-14', avgMinutes: 12 },
    { date: '2025-11-15', avgMinutes: 0 },
    { date: '2025-11-16', avgMinutes: 0 },
    { date: '2025-11-17', avgMinutes: 0 }
  ],
  articlePerformance: todaysArticles,
  qualityMetrics: {
    avgQualityScore: 8.2,
    errorRate: 3.5,
    teamSatisfaction: 7.8
  },
  weekOverWeek: {
    captureRateChange: 28.5, // Up from 48.7% last week to 62.5% this week
    publishTimeChange: -25.0, // Improved by 25% (was 16 min, now 12 min)
    articleCountChange: 14.3 // Up from 28 articles last week to 32 this week
  }
}

// Monthly Strategic Dashboard Data
export const monthlyMetrics: MonthlyMetrics = {
  month: 'November',
  year: 2025,
  traffic: {
    current: 15200000, // 15.2M
    baseline: 14770000, // 14.77M (November baseline)
    target: 18500000, // 18.5M (6-month target)
    monthOverMonth: 2.9, // +2.9% from October
    yearOverYear: 31.5, // +31.5% from November 2024
    topStoriesContribution: 430000, // 430K from Top Stories
    topStoriesPercentage: 2.8 // 2.8% of total traffic
  },
  backlinks: {
    referringDomains: 8245,
    newDomains: 113,
    lostDomains: 18,
    domainRating: 72,
    drChange: 0, // Stable this month
    avgDomainQuality: 45, // Average DR of new domains
    targetDomains: 10000, // Q2 2026 target
    progressPercentage: 6.5 // (8245 - 8132) / (10000 - 8132) * 100
  },
  keywords: {
    totalKeywords: 514000,
    top3Keywords: 188000,
    featuredSnippets: 67,
    newFeaturedSnippets: 5,
    highDifficultyImproving: 12 // Out of 50 tracked
  },
  revenue: {
    additionalRevenue: 12900000, // Rp 12.9M additional this month
    rpm: 30, // Rp 30 per 1000 visits
    investmentToDate: 45000000, // Rp 45M invested so far
    roi: 28.7 // 28.7% ROI (early stages)
  },
  competitive: {
    detik: {
      traffic: 93500000,
      gap: 6.15, // 93.5M / 15.2M = 6.15x
      referringDomains: 56386,
      domainRating: 89
    },
    kompas: {
      traffic: 26800000,
      gap: 1.76, // 26.8M / 15.2M = 1.76x
      referringDomains: 53931,
      domainRating: 87
    },
    liputan6: {
      traffic: 20200000,
      gap: 1.33, // 20.2M / 15.2M = 1.33x
      referringDomains: 30293,
      domainRating: 85
    },
    kapanlagi: {
      traffic: 15200000,
      gap: 1.0,
      referringDomains: 8245,
      domainRating: 72
    },
    marketShare: 9.8 // 15.2M / 155.7M total = 9.8%
  }
}

// Historical data for charts (last 6 months)
export const trafficHistory = [
  { date: 'May 2025', value: 16326254 },
  { date: 'Jun 2025', value: 14585000 },
  { date: 'Jul 2025', value: 10715337 },
  { date: 'Aug 2025', value: 9564884 },
  { date: 'Sep 2025', value: 9203091 },
  { date: 'Oct 2025', value: 11041552 },
  { date: 'Nov 2025', value: 15200000 }
]

export const referringDomainsHistory = [
  { date: 'May 2025', value: 8050 },
  { date: 'Jun 2025', value: 8072 },
  { date: 'Jul 2025', value: 8095 },
  { date: 'Aug 2025', value: 8118 },
  { date: 'Sep 2025', value: 8132 },
  { date: 'Oct 2025', value: 8162 },
  { date: 'Nov 2025', value: 8245 }
]

export const domainRatingHistory = [
  { date: 'May 2025', value: 72 },
  { date: 'Jun 2025', value: 72 },
  { date: 'Jul 2025', value: 72 },
  { date: 'Aug 2025', value: 72 },
  { date: 'Sep 2025', value: 72 },
  { date: 'Oct 2025', value: 72 },
  { date: 'Nov 2025', value: 72 }
]
