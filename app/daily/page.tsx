'use client'

import { MetricCard } from "@/components/metric-card"
import { StatusBadge } from "@/components/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { dailyMetrics, todaysArticles } from "@/lib/data/mockData"
import {
  Bell,
  FileText,
  Trophy,
  Target,
  Clock,
  TrendingUp,
  CheckCircle2,
  XCircle,
  AlertCircle
} from "lucide-react"

export default function DailyDashboard() {
  const {
    breakingNewsAlerts,
    articlesPublished,
    topStoriesHits,
    captureRate,
    avgPublishTime,
    targetPublishTime,
    qualityScore,
    errorRate,
    teamSatisfaction,
    firstToPublishCount,
    competitors
  } = dailyMetrics

  const getCaptureStatus = () => {
    if (captureRate >= 50) return 'green'
    if (captureRate >= 30) return 'yellow'
    return 'red'
  }

  const getPublishTimeStatus = () => {
    if (avgPublishTime <= 10) return 'green'
    if (avgPublishTime <= 15) return 'yellow'
    return 'red'
  }

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Daily Operations</h2>
          <p className="text-muted-foreground">
            Real-time breaking news performance • {new Date().toLocaleDateString('id-ID', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={getCaptureStatus()} label="Overall Status" />
          <Badge variant="outline" className="text-xs">
            Auto-refresh: 60s
          </Badge>
        </div>
      </div>

      {/* Hero Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Breaking News Alerts"
          value={breakingNewsAlerts}
          icon={<Bell className="h-4 w-4" />}
          subtitle="Today"
          status="green"
        />
        <MetricCard
          title="Articles Published"
          value={articlesPublished}
          icon={<FileText className="h-4 w-4" />}
          subtitle={`${topStoriesHits} in Top Stories`}
          status={getCaptureStatus()}
        />
        <MetricCard
          title="Top Stories Hits"
          value={`${topStoriesHits}/${articlesPublished}`}
          icon={<Trophy className="h-4 w-4" />}
          subtitle={`${captureRate}% capture rate`}
          target="50-70%"
          status={getCaptureStatus()}
        />
        <MetricCard
          title="Avg Publish Time"
          value={`${avgPublishTime} min`}
          icon={<Clock className="h-4 w-4" />}
          subtitle="From alert to publish"
          target={`${targetPublishTime} min`}
          status={getPublishTimeStatus()}
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard
          title="Quality Score"
          value={`${qualityScore}/10`}
          icon={<CheckCircle2 className="h-4 w-4" />}
          status="green"
          subtitle="Editor reviews"
        />
        <MetricCard
          title="Error Rate"
          value={`${errorRate}%`}
          icon={errorRate < 5 ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          status={errorRate < 5 ? 'green' : 'yellow'}
          target="< 5%"
        />
        <MetricCard
          title="First to Publish"
          value={`${firstToPublishCount}/${articlesPublished}`}
          icon={<TrendingUp className="h-4 w-4" />}
          status={firstToPublishCount >= 3 ? 'green' : 'yellow'}
          subtitle="Beat competitors"
        />
      </div>

      {/* Today's Articles Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Articles</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Article Title</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Speed</TableHead>
                <TableHead>Top Stories</TableHead>
                <TableHead className="text-right">Traffic (24h)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {todaysArticles.map((article, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium max-w-xs truncate">
                    {article.title}
                  </TableCell>
                  <TableCell>{article.author}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(article.publishedAt).toLocaleTimeString('id-ID', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </TableCell>
                  <TableCell>
                    <Badge variant={article.publishSpeed <= 10 ? "default" : article.publishSpeed <= 15 ? "secondary" : "destructive"}>
                      {article.publishSpeed} min
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {article.inTopStories ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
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

      {/* Competitor Speed Tracking */}
      <Card>
        <CardHeader>
          <CardTitle>Competitor Speed Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Competitor</TableHead>
                <TableHead>Article</TableHead>
                <TableHead>Their Time</TableHead>
                <TableHead>Our Time</TableHead>
                <TableHead>Result</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {competitors.map((comp, i) => {
                if (!comp.kapanlagiPublished) return null
                const ourTime = new Date(`2025-11-14 ${comp.kapanlagiTime}`)
                const theirTime = new Date(`2025-11-14 ${comp.publishTime}`)
                const diff = Math.round((ourTime.getTime() - theirTime.getTime()) / 60000)
                const wonRace = diff < 0

                return (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{comp.name}</TableCell>
                    <TableCell className="max-w-xs truncate">{comp.articleTitle}</TableCell>
                    <TableCell>{comp.publishTime}</TableCell>
                    <TableCell>{comp.kapanlagiTime}</TableCell>
                    <TableCell>
                      {wonRace ? (
                        <Badge className="bg-green-500">
                          <Trophy className="h-3 w-3 mr-1" />
                          We won! ({Math.abs(diff)} min faster)
                        </Badge>
                      ) : (
                        <Badge variant="destructive">
                          Behind ({diff} min)
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
