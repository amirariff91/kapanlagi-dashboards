// TypeScript types for KapanLagi Dashboard Metrics
// Based on KAPANLAGI_OPS_METRICS.md

export interface DailyMetrics {
  date: string
  breakingNewsAlerts: number
  articlesPublished: number
  topStoriesHits: number
  captureRate: number
  avgPublishTime: number // in minutes
  targetPublishTime: number // in minutes
  qualityScore: number // 1-10
  errorRate: number // percentage
  teamSatisfaction: number // 1-10
  firstToPublishCount: number
  competitors: CompetitorSpeed[]
}

export interface CompetitorSpeed {
  name: string
  articleTitle: string
  publishTime: string
  kapanlagiPublished: boolean
  kapanlagiTime?: string
}

export interface WeeklyMetrics {
  weekStart: string
  weekEnd: string
  topStoriesCapture: DailyCapture[]
  avgPublishTime: DailyAverage[]
  articlePerformance: ArticlePerformance[]
  qualityMetrics: {
    avgQualityScore: number
    errorRate: number
    teamSatisfaction: number
  }
  weekOverWeek: {
    captureRateChange: number
    publishTimeChange: number
    articleCountChange: number
  }
}

export interface DailyCapture {
  date: string
  captureRate: number
}

export interface DailyAverage {
  date: string
  avgMinutes: number
}

export interface ArticlePerformance {
  title: string
  publishedAt: string
  inTopStories: boolean
  traffic24h: number
  publishSpeed: number // minutes
  author: string
}

export interface MonthlyMetrics {
  month: string
  year: number
  traffic: TrafficMetrics
  backlinks: BacklinkMetrics
  keywords: KeywordMetrics
  revenue: RevenueMetrics
  competitive: CompetitiveMetrics
}

export interface TrafficMetrics {
  current: number
  baseline: number
  target: number
  monthOverMonth: number // percentage
  yearOverYear: number // percentage
  topStoriesContribution: number
  topStoriesPercentage: number
}

export interface BacklinkMetrics {
  referringDomains: number
  newDomains: number
  lostDomains: number
  domainRating: number
  drChange: number
  avgDomainQuality: number
  targetDomains: number
  progressPercentage: number
}

export interface KeywordMetrics {
  totalKeywords: number
  top3Keywords: number
  featuredSnippets: number
  newFeaturedSnippets: number
  highDifficultyImproving: number
}

export interface RevenueMetrics {
  additionalRevenue: number // in Rupiah
  rpm: number // Revenue per 1000 visits
  investmentToDate: number
  roi: number // percentage
}

export interface CompetitiveMetrics {
  detik: CompetitorData
  kompas: CompetitorData
  liputan6: CompetitorData
  kapanlagi: CompetitorData
  marketShare: number // percentage
}

export interface CompetitorData {
  traffic: number
  gap: number // multiplier (e.g., 6.3x)
  referringDomains: number
  domainRating: number
}

export interface StatusBadgeProps {
  status: 'green' | 'yellow' | 'red'
  label: string
}

export interface MetricCardProps {
  title: string
  value: string | number
  change?: number
  changeType?: 'positive' | 'negative' | 'neutral'
  target?: string | number
  status?: 'green' | 'yellow' | 'red'
  icon?: React.ReactNode
}

export interface TrendData {
  date: string
  value: number
  label?: string
}

export interface ChartConfig {
  data: TrendData[]
  dataKey: string
  color?: string
  height?: number
  showGrid?: boolean
  showTooltip?: boolean
}
