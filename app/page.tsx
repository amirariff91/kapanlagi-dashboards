'use client'

import Link from "next/link"
import { MetricCard } from "@/components/metric-card"
import { StatusBadge } from "@/components/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { dailyMetrics, weeklyMetrics, monthlyMetrics, referringDomainsHistory } from "@/lib/data/mockData"
import {
  TrendingUp,
  Target,
  BarChart3,
  Zap,
  Calendar,
  ArrowRight
} from "lucide-react"

export default function HomePage() {
  const { captureRate, avgPublishTime, topStoriesHits, articlesPublished, breakingNewsAlerts } = dailyMetrics
  const currentData = weeklyMetrics.topStoriesCapture.filter(d => d.captureRate > 0)
  const avgWeeklyCaptureRate = currentData.reduce((sum, d) => sum + d.captureRate, 0) / currentData.length
  const { traffic, backlinks, competitive } = monthlyMetrics

  const getCaptureStatus = () => {
    if (captureRate >= 50) return 'green'
    if (captureRate >= 30) return 'yellow'
    return 'red'
  }

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">KapanLagi Metrics Dashboard</h2>
          <p className="text-muted-foreground">
            Operational metrics tracking for Top Stories & Backlink Strategy
          </p>
        </div>
        <StatusBadge status={getCaptureStatus()} label="System Status" />
      </div>

      {/* Today's Snapshot */}
      <div className="rounded-lg border bg-gradient-to-br from-orange-50 to-red-50 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="h-5 w-5 text-orange-600" />
          <h3 className="text-lg font-semibold">Today's Snapshot</h3>
          <Badge variant="outline" className="ml-2 text-xs bg-green-50 text-green-700 border-green-200">
            Live
          </Badge>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Breaking News</p>
            <p className="text-3xl font-bold">{breakingNewsAlerts}</p>
            <p className="text-xs text-muted-foreground">alerts today</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Top Stories Hits</p>
            <p className="text-3xl font-bold text-green-600">{topStoriesHits}/{articlesPublished}</p>
            <p className="text-xs text-muted-foreground">{captureRate}% capture rate</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Avg Publish Time</p>
            <p className="text-3xl font-bold">{avgPublishTime} min</p>
            <p className="text-xs text-muted-foreground">target: 10 min</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Status</p>
            <p className="text-3xl font-bold text-green-600">
              {captureRate >= 50 ? '✓' : captureRate >= 30 ? '⚠' : '✗'}
            </p>
            <p className="text-xs text-muted-foreground">
              {captureRate >= 50 ? 'On target' : captureRate >= 30 ? 'Below target' : 'Needs attention'}
            </p>
          </div>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Monthly Traffic"
          value={`${(traffic.current / 1000000).toFixed(1)}M`}
          change={traffic.monthOverMonth}
          changeType="positive"
          target={`${(traffic.target / 1000000).toFixed(1)}M`}
          status={traffic.current >= traffic.baseline ? 'green' : 'yellow'}
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <MetricCard
          title="Referring Domains"
          value={backlinks.referringDomains.toLocaleString()}
          change={((backlinks.referringDomains - referringDomainsHistory[0].value) / referringDomainsHistory[0].value * 100)}
          changeType="positive"
          target="10K"
          status={backlinks.referringDomains >= 8000 ? 'green' : 'yellow'}
          icon={<BarChart3 className="h-4 w-4" />}
        />
        <MetricCard
          title="Domain Rating"
          value={`DR ${backlinks.domainRating}`}
          subtitle="Ahrefs metric"
          target="DR 75-76"
          status={backlinks.domainRating >= 72 ? 'green' : 'yellow'}
          icon={<Target className="h-4 w-4" />}
        />
        <MetricCard
          title="Weekly Capture Rate"
          value={`${avgWeeklyCaptureRate.toFixed(1)}%`}
          change={weeklyMetrics.weekOverWeek.captureRateChange}
          changeType="positive"
          target="50-70%"
          status={avgWeeklyCaptureRate >= 50 ? 'green' : 'yellow'}
          icon={<Target className="h-4 w-4" />}
        />
      </div>

      {/* Dashboard Quick Links */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Zap className="h-8 w-8 text-orange-600" />
              <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                Live
              </Badge>
            </div>
            <CardTitle className="mt-4">Daily Operations</CardTitle>
            <p className="text-sm text-muted-foreground">
              Real-time breaking news performance tracking
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Today's alerts:</span>
                <span className="font-medium">{breakingNewsAlerts}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Articles published:</span>
                <span className="font-medium">{articlesPublished}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Current capture:</span>
                <span className="font-medium text-green-600">{captureRate}%</span>
              </div>
            </div>
            <Link href="/daily">
              <Button className="w-full" variant="default">
                View Daily Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
            <CardTitle className="mt-4">Weekly Tactical</CardTitle>
            <p className="text-sm text-muted-foreground">
              7-day performance review and team health
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Avg capture rate:</span>
                <span className="font-medium">{avgWeeklyCaptureRate.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Week-over-week:</span>
                <span className="font-medium text-green-600">+{weeklyMetrics.weekOverWeek.captureRateChange.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Quality score:</span>
                <span className="font-medium">{weeklyMetrics.qualityMetrics.avgQualityScore}/10</span>
              </div>
            </div>
            <Link href="/weekly">
              <Button className="w-full" variant="default">
                View Weekly Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <BarChart3 className="h-8 w-8 text-purple-600" />
            </div>
            <CardTitle className="mt-4">Monthly Strategic</CardTitle>
            <p className="text-sm text-muted-foreground">
              Strategic overview, ROI & competitive position
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Traffic this month:</span>
                <span className="font-medium">{(traffic.current / 1000000).toFixed(1)}M</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">New ref domains:</span>
                <span className="font-medium text-green-600">+{backlinks.newDomains}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Market share:</span>
                <span className="font-medium">{competitive.marketShare}%</span>
              </div>
            </div>
            <Link href="/monthly">
              <Button className="w-full" variant="default">
                View Monthly Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Strategic Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Strategic Progress Overview</CardTitle>
          <p className="text-sm text-muted-foreground">
            November 2025 - Tracking toward 6-month and 12-month targets
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Traffic Growth</span>
                <Badge variant="outline" className="text-xs">
                  +{traffic.monthOverMonth}% MoM
                </Badge>
              </div>
              <div className="text-2xl font-bold">
                {(traffic.current / 1000000).toFixed(1)}M
              </div>
              <div className="text-xs text-muted-foreground">
                Target: {(traffic.target / 1000000).toFixed(1)}M (6-month) • 21.4M (12-month)
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{ width: `${(traffic.current / traffic.target * 100)}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Backlink Growth</span>
                <Badge variant="outline" className="text-xs">
                  +{backlinks.newDomains} domains
                </Badge>
              </div>
              <div className="text-2xl font-bold">
                {backlinks.referringDomains.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground">
                Target: 10K (Q2 2026) • 15K (EOY 2026)
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${(backlinks.referringDomains / 10000 * 100)}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Top Stories Capture</span>
                <Badge variant="outline" className="text-xs">
                  Target: 50-70%
                </Badge>
              </div>
              <div className="text-2xl font-bold">
                {avgWeeklyCaptureRate.toFixed(1)}%
              </div>
              <div className="text-xs text-muted-foreground">
                Significant improvement from &lt;5% baseline
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-orange-600 h-2 rounded-full"
                  style={{ width: `${Math.min(avgWeeklyCaptureRate / 70 * 100, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Insights */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              Current Wins
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-600 mt-2" />
                <span>
                  <strong>Capture rate at {captureRate}%</strong> - exceeding 50% target
                </span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-600 mt-2" />
                <span>
                  <strong>Traffic up {traffic.monthOverMonth}% MoM</strong> - on track to 18.5M target
                </span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-600 mt-2" />
                <span>
                  <strong>+{backlinks.newDomains} new domains this month</strong> - healthy backlink growth
                </span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-600 mt-2" />
                <span>
                  <strong>Quality score {weeklyMetrics.qualityMetrics.avgQualityScore}/10</strong> - maintaining standards
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-orange-600" />
              Focus Areas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-orange-600 mt-2" />
                <span>
                  <strong>Publish speed optimization</strong> - target &lt;10 min (current: {avgPublishTime} min)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-orange-600 mt-2" />
                <span>
                  <strong>Competitive gap</strong> - Detik leads by 6.15x traffic
                </span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-orange-600 mt-2" />
                <span>
                  <strong>Domain rating growth</strong> - target DR 75-76 (current: DR {backlinks.domainRating})
                </span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-orange-600 mt-2" />
                <span>
                  <strong>Sustain momentum</strong> - maintain quality while scaling volume
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
