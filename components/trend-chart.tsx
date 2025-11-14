'use client'

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface TrendData {
  date: string
  value: number
  label?: string
}

interface TrendChartProps {
  title: string
  data: TrendData[]
  dataKey?: string
  type?: 'line' | 'area' | 'bar'
  color?: string
  height?: number
  showGrid?: boolean
  showLegend?: boolean
  valueFormatter?: (value: number) => string
}

export function TrendChart({
  title,
  data,
  dataKey = 'value',
  type = 'line',
  color = '#FF4500',
  height = 300,
  showGrid = true,
  showLegend = false,
  valueFormatter
}: TrendChartProps) {
  const formatValue = (value: number) => {
    if (valueFormatter) return valueFormatter(value)
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`
    if (value >= 1000) return `${(value / 1000).toFixed(1)}K`
    return value.toString()
  }

  const ChartComponent = type === 'bar' ? BarChart : type === 'area' ? AreaChart : LineChart

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <ChartComponent data={data}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" opacity={0.1} />}
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={formatValue}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null
                return (
                  <div className="bg-background border rounded-lg shadow-lg p-3">
                    <p className="text-sm font-medium">{payload[0].payload.date}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatValue(payload[0].value as number)}
                    </p>
                  </div>
                )
              }}
            />
            {showLegend && <Legend />}
            {type === 'line' && (
              <Line
                type="monotone"
                dataKey={dataKey}
                stroke={color}
                strokeWidth={2}
                dot={{ fill: color, r: 4 }}
                activeDot={{ r: 6 }}
              />
            )}
            {type === 'area' && (
              <Area
                type="monotone"
                dataKey={dataKey}
                stroke={color}
                strokeWidth={2}
                fill={color}
                fillOpacity={0.2}
              />
            )}
            {type === 'bar' && (
              <Bar
                dataKey={dataKey}
                fill={color}
                radius={[4, 4, 0, 0]}
              />
            )}
          </ChartComponent>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
