'use client'

import { MetricCard } from "@/components/metric-card"
import { TrendChart } from "@/components/trend-chart"
import { ProgressBar } from "@/components/progress-bar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { monthlyMetrics, trafficHistory, referringDomainsHistory } from "@/lib/data/mockData"
import {
  TrendingUp,
  Users,
  Link2,
  DollarSign,
  Trophy,
  Target,
  BarChart3
} from "lucide-react"

export default function MonthlyDashboard() {
  const {
    month,
    year,
    traffic,
    backlinks,
    keywords,
    revenue,
    competitive
  } = monthlyMetrics

  const formatRupiah = (value: number) => {
    return `Rp ${(value / 1000000).toFixed(1)}M`
  }

  const formatTraffic = (value: number) => {
    return `${(value / 1000000).toFixed(2)}M`
  }

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Monthly Strategic Overview</h2>
          <p className="text-muted-foreground">
            {month} {year} Performance Report
          </p>
        </div>
      </div>

      {/* Traffic Overview */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Traffic Performance</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Current Traffic"
            value={formatTraffic(traffic.current)}
            change={traffic.monthOverMonth}
            changeType="positive"
            subtitle="Monthly organic visits"
            icon={<Users className="h-4 w-4" />}
            status="green"
          />
          <MetricCard
            title="vs. Baseline"
            value={`+${((traffic.current - traffic.baseline) / 1000000).toFixed(2)}M`}
            change={((traffic.current - traffic.baseline) / traffic.baseline * 100)}
            changeType="positive"
            subtitle={`Baseline: ${formatTraffic(traffic.baseline)}`}
            icon={<TrendingUp className="h-4 w-4" />}
            status="green"
          />
          <MetricCard
            title="Top Stories Contribution"
            value={formatTraffic(traffic.topStoriesContribution)}
            subtitle={`${traffic.topStoriesPercentage.toFixed(1)}% of total`}
            icon={<Trophy className="h-4 w-4" />}
            status="yellow"
          />
          <MetricCard
            title="Progress to Target"
            value={`${((traffic.current / traffic.target) * 100).toFixed(1)}%`}
            subtitle={`Target: ${formatTraffic(traffic.target)} (6 mo)`}
            icon={<Target className="h-4 w-4" />}
            status="yellow"
          />
        </div>

        <div className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Traffic Trend (Last 7 Months)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <ProgressBar
                  value={traffic.current}
                  max={traffic.target}
                  label="Progress to 6-month target (18.5M)"
                  color="orange"
                />
              </div>
              <TrendChart
                title="Monthly Traffic Trend"
                data={trafficHistory}
                type="area"
                color="#FF4500"
                height={300}
                valueFormatter={formatTraffic}
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Backlink Progress */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Backlink Acquisition (FIX #6)</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Referring Domains"
            value={backlinks.referringDomains.toLocaleString()}
            change={((backlinks.newDomains - backlinks.lostDomains) / backlinks.referringDomains * 100)}
            changeType="positive"
            subtitle={`+${backlinks.newDomains} new, -${backlinks.lostDomains} lost`}
            icon={<Link2 className="h-4 w-4" />}
            status="green"
          />
          <MetricCard
            title="Domain Rating"
            value={backlinks.domainRating}
            change={backlinks.drChange}
            changeType={backlinks.drChange > 0 ? "positive" : "neutral"}
            subtitle="Stable this month"
            icon={<BarChart3 className="h-4 w-4" />}
            status="green"
          />
          <MetricCard
            title="Avg Domain Quality"
            value={`DR ${backlinks.avgDomainQuality}`}
            subtitle="New domains acquired"
            icon={<Trophy className="h-4 w-4" />}
            status="green"
          />
          <MetricCard
            title="Progress to 10K Target"
            value={`${backlinks.progressPercentage.toFixed(1)}%`}
            subtitle={`${(backlinks.targetDomains - backlinks.referringDomains).toLocaleString()} remaining`}
            icon={<Target className="h-4 w-4" />}
            status="yellow"
          />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Referring Domains Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <ProgressBar
                  value={backlinks.referringDomains}
                  max={backlinks.targetDomains}
                  label="Progress to Q2 2026 target (10,000)"
                  color="blue"
                />
              </div>
              <TrendChart
                title="Domain Growth"
                data={referringDomainsHistory}
                type="line"
                color="#3b82f6"
                height={250}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Backlink Milestones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Current (Nov 2025)</span>
                  <Badge className="bg-green-500">Achieved</Badge>
                </div>
                <ProgressBar
                  value={8245}
                  max={8245}
                  showPercentage={false}
                  color="green"
                  size="sm"
                />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Target Q2 2026 (10K)</span>
                  <span className="text-sm text-muted-foreground">6 months</span>
                </div>
                <ProgressBar
                  value={8245}
                  max={10000}
                  showPercentage={false}
                  color="blue"
                  size="sm"
                />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Target End 2026 (15K)</span>
                  <span className="text-sm text-muted-foreground">13 months</span>
                </div>
                <ProgressBar
                  value={8245}
                  max={15000}
                  showPercentage={false}
                  color="orange"
                  size="sm"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Keywords & Revenue */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Keyword Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Total Keywords Ranking</span>
              <span className="text-2xl font-bold">{(keywords.totalKeywords / 1000).toFixed(0)}K</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Top 3 Positions</span>
              <span className="text-2xl font-bold">{(keywords.top3Keywords / 1000).toFixed(0)}K</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Featured Snippets</span>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">{keywords.featuredSnippets}</span>
                <Badge className="bg-green-500">+{keywords.newFeaturedSnippets} new</Badge>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">High-Difficulty Keywords Improving</span>
              <span className="text-2xl font-bold">{keywords.highDifficultyImproving}/50</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue & ROI</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Additional Revenue (Nov)</span>
              <span className="text-2xl font-bold text-green-600">{formatRupiah(revenue.additionalRevenue)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Revenue per 1000 Visits</span>
              <span className="text-2xl font-bold">Rp {revenue.rpm}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Investment to Date</span>
              <span className="text-2xl font-bold">{formatRupiah(revenue.investmentToDate)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">ROI (to date)</span>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-green-600">{revenue.roi.toFixed(1)}%</span>
                <Badge variant="outline" className="text-xs">Early stages</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Competitive Position */}
      <Card>
        <CardHeader>
          <CardTitle>Competitive Position (November 2025)</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Competitor</TableHead>
                <TableHead className="text-right">Traffic</TableHead>
                <TableHead className="text-right">Gap vs KapanLagi</TableHead>
                <TableHead className="text-right">Referring Domains</TableHead>
                <TableHead className="text-right">Domain Rating</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Detik.com</TableCell>
                <TableCell className="text-right">{formatTraffic(competitive.detik.traffic)}</TableCell>
                <TableCell className="text-right">
                  <Badge variant="destructive">{competitive.detik.gap.toFixed(1)}x ahead</Badge>
                </TableCell>
                <TableCell className="text-right">{competitive.detik.referringDomains.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                  <Badge>DR {competitive.detik.domainRating}</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Kompas.com</TableCell>
                <TableCell className="text-right">{formatTraffic(competitive.kompas.traffic)}</TableCell>
                <TableCell className="text-right">
                  <Badge variant="secondary">{competitive.kompas.gap.toFixed(1)}x ahead</Badge>
                </TableCell>
                <TableCell className="text-right">{competitive.kompas.referringDomains.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                  <Badge>DR {competitive.kompas.domainRating}</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Liputan6.com</TableCell>
                <TableCell className="text-right">{formatTraffic(competitive.liputan6.traffic)}</TableCell>
                <TableCell className="text-right">
                  <Badge variant="secondary">{competitive.liputan6.gap.toFixed(1)}x ahead</Badge>
                </TableCell>
                <TableCell className="text-right">{competitive.liputan6.referringDomains.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                  <Badge>DR {competitive.liputan6.domainRating}</Badge>
                </TableCell>
              </TableRow>
              <TableRow className="bg-muted/50">
                <TableCell className="font-bold">KapanLagi.com</TableCell>
                <TableCell className="text-right font-bold">{formatTraffic(competitive.kapanlagi.traffic)}</TableCell>
                <TableCell className="text-right">
                  <Badge className="bg-green-500">Baseline</Badge>
                </TableCell>
                <TableCell className="text-right font-bold">{competitive.kapanlagi.referringDomains.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                  <Badge className="bg-orange-500">DR {competitive.kapanlagi.domainRating}</Badge>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold mb-2">Market Share</h4>
              <div className="text-3xl font-bold">{competitive.marketShare.toFixed(1)}%</div>
              <p className="text-sm text-muted-foreground">
                Of top 4 sites (155.7M total market)
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-2">Critical Gap</h4>
              <div className="text-3xl font-bold text-red-600">
                {((competitive.detik.referringDomains / competitive.kapanlagi.referringDomains).toFixed(1))}x
              </div>
              <p className="text-sm text-muted-foreground">
                Backlink deficit vs. Detik (56K vs 8.2K domains)
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Strategic Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Strategic Insights & Next Steps</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
              <TrendingUp className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-green-900">Strong recovery momentum:</strong>
                <span className="text-green-800"> Traffic up {traffic.monthOverMonth.toFixed(1)}% MoM and {traffic.yearOverYear.toFixed(1)}% YoY. Continue current Top Stories optimization.</span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <Link2 className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-blue-900">Backlink progress on track:</strong>
                <span className="text-blue-800"> Acquired {backlinks.newDomains} new domains this month (target: 80-100/month). Need to maintain pace to hit 10K by Q2 2026.</span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <Target className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-yellow-900">Top Stories contribution still low:</strong>
                <span className="text-yellow-800"> Only {traffic.topStoriesPercentage.toFixed(1)}% of total traffic from Top Stories. Should be 15-20% once fully optimized.</span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <Trophy className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-red-900">Competitive gap remains large:</strong>
                <span className="text-red-800"> Still 1.3x-6.2x behind competitors in traffic. Backlink deficit (6.9x gap with Detik) is the strategic ceiling preventing growth past 20M.</span>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-muted rounded-lg">
            <h4 className="font-semibold mb-2">December Priorities:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Maintain Top Stories capture rate above 50% (currently trending at 62%)</li>
              <li>Launch 2-3 Digital PR campaigns to acquire 100+ new referring domains</li>
              <li>Target 10-15 high-difficulty keywords showing improvement</li>
              <li>Aim for 16M+ traffic (sustained growth from 15.2M)</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
