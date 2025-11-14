'use client'

import { MetricCard } from "@/components/metric-card"
import { TrendChart } from "@/components/trend-chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { weeklyMetrics } from "@/lib/data/mockData"
import {
  TrendingUp,
  TrendingDown,
  Target,
  Clock,
  Star,
  AlertTriangle
} from "lucide-react"

export default function WeeklyDashboard() {
  const {
    weekStart,
    weekEnd,
    topStoriesCapture,
    avgPublishTime,
    articlePerformance,
    qualityMetrics,
    weekOverWeek
  } = weeklyMetrics

  const currentData = topStoriesCapture.filter(d => d.captureRate > 0)
  const avgCaptureRate = currentData.reduce((sum, d) => sum + d.captureRate, 0) / currentData.length
  const currentAvgPublishTime = avgPublishTime.filter(d => d.avgMinutes > 0)
  const avgPublishMinutes = currentAvgPublishTime.reduce((sum, d) => sum + d.avgMinutes, 0) / currentAvgPublishTime.length

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Weekly Tactical Review</h2>
          <p className="text-muted-foreground">
            Week of {new Date(weekStart).toLocaleDateString('id-ID')} - {new Date(weekEnd).toLocaleDateString('id-ID')}
          </p>
        </div>
      </div>

      {/* Week Summary Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Avg Capture Rate"
          value={`${avgCaptureRate.toFixed(1)}%`}
          change={weekOverWeek.captureRateChange}
          changeType="positive"
          target="50-70%"
          status={avgCaptureRate >= 50 ? 'green' : avgCaptureRate >= 30 ? 'yellow' : 'red'}
          icon={<Target className="h-4 w-4" />}
        />
        <MetricCard
          title="Avg Publish Time"
          value={`${avgPublishMinutes.toFixed(1)} min`}
          change={Math.abs(weekOverWeek.publishTimeChange)}
          changeType="positive"
          target="< 10 min"
          status={avgPublishMinutes <= 10 ? 'green' : avgPublishMinutes <= 15 ? 'yellow' : 'red'}
          icon={<Clock className="h-4 w-4" />}
        />
        <MetricCard
          title="Articles Published"
          value="32"
          change={weekOverWeek.articleCountChange}
          changeType="positive"
          subtitle="This week"
          icon={<TrendingUp className="h-4 w-4" />}
          status="green"
        />
        <MetricCard
          title="Quality Score"
          value={`${qualityMetrics.avgQualityScore}/10`}
          subtitle={`${qualityMetrics.errorRate}% error rate`}
          icon={<Star className="h-4 w-4" />}
          status={qualityMetrics.avgQualityScore >= 8 ? 'green' : 'yellow'}
        />
      </div>

      {/* Trend Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <TrendChart
          title="Top Stories Capture Rate (Daily)"
          data={topStoriesCapture.filter(d => d.captureRate > 0).map(d => ({
            date: new Date(d.date).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric' }),
            value: d.captureRate
          }))}
          type="area"
          color="#10b981"
          valueFormatter={(v) => `${v.toFixed(1)}%`}
        />
        <TrendChart
          title="Average Publish Time (Daily)"
          data={avgPublishTime.filter(d => d.avgMinutes > 0).map(d => ({
            date: new Date(d.date).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric' }),
            value: d.avgMinutes
          }))}
          type="line"
          color="#FF4500"
          valueFormatter={(v) => `${v.toFixed(1)} min`}
        />
      </div>

      {/* Week over Week Comparison */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Capture Rate Change</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              +{weekOverWeek.captureRateChange.toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Up from 48.7% last week to {avgCaptureRate.toFixed(1)}% this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Publish Time Improvement</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              -{Math.abs(weekOverWeek.publishTimeChange).toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Improved from 16 min to {avgPublishMinutes.toFixed(1)} min
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Article Volume Change</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              +{weekOverWeek.articleCountChange.toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Up from 28 articles to 32 articles
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Top Performing Articles */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Articles This Week</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Article Title</TableHead>
                <TableHead>Published</TableHead>
                <TableHead>Speed</TableHead>
                <TableHead>Top Stories</TableHead>
                <TableHead className="text-right">Traffic (24h)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {articlePerformance
                .sort((a, b) => b.traffic24h - a.traffic24h)
                .slice(0, 10)
                .map((article, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium max-w-md truncate">
                      {article.title}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(article.publishedAt).toLocaleDateString('id-ID', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={article.publishSpeed <= 10 ? "default" : "secondary"}
                        className={article.publishSpeed <= 10 ? "bg-green-500" : ""}
                      >
                        {article.publishSpeed} min
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {article.inTopStories ? (
                        <Badge className="bg-green-500">Yes</Badge>
                      ) : (
                        <Badge variant="outline">No</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {article.traffic24h.toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Quality & Team Health */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quality Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Average Quality Score</span>
              <span className="text-2xl font-bold">{qualityMetrics.avgQualityScore}/10</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Error Rate</span>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">{qualityMetrics.errorRate}%</span>
                {qualityMetrics.errorRate < 5 ? (
                  <Badge className="bg-green-500">Good</Badge>
                ) : (
                  <Badge variant="destructive">
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    Above Target
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Team Satisfaction</span>
              <span className="text-2xl font-bold">{qualityMetrics.teamSatisfaction}/10</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Key Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <TrendingUp className="h-4 w-4 text-green-500 mt-0.5" />
                <span>
                  <strong>Great progress!</strong> Capture rate up 28.5% week-over-week, now averaging {avgCaptureRate.toFixed(1)}%
                </span>
              </li>
              <li className="flex items-start gap-2">
                <TrendingUp className="h-4 w-4 text-green-500 mt-0.5" />
                <span>
                  <strong>Publishing speed improving:</strong> Average time reduced by 25% to {avgPublishMinutes.toFixed(1)} minutes
                </span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />
                <span>
                  <strong>Watch out:</strong> Still 3 articles published over 15 minutes - need workflow optimization
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Star className="h-4 w-4 text-green-500 mt-0.5" />
                <span>
                  <strong>Quality maintained:</strong> Quality score at 8.2/10 despite faster pace
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
