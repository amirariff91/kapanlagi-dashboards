import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUp, ArrowDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

interface MetricCardProps {
  title: string
  value: string | number
  change?: number
  changeType?: 'positive' | 'negative' | 'neutral'
  target?: string | number
  status?: 'green' | 'yellow' | 'red'
  icon?: React.ReactNode
  subtitle?: string
}

export function MetricCard({
  title,
  value,
  change,
  changeType = 'neutral',
  target,
  status,
  icon,
  subtitle
}: MetricCardProps) {
  const getChangeIcon = () => {
    if (!change) return null
    if (changeType === 'positive') return <ArrowUp className="h-4 w-4" />
    if (changeType === 'negative') return <ArrowDown className="h-4 w-4" />
    return <Minus className="h-4 w-4" />
  }

  const getChangeColor = () => {
    if (changeType === 'positive') return 'text-green-600'
    if (changeType === 'negative') return 'text-red-600'
    return 'text-gray-600'
  }

  const getStatusColor = () => {
    if (status === 'green') return 'bg-green-500'
    if (status === 'yellow') return 'bg-yellow-500'
    if (status === 'red') return 'bg-red-500'
    return 'bg-gray-500'
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon && <div className="text-muted-foreground">{icon}</div>}
        {status && (
          <Badge className={cn("h-2 w-2 p-0", getStatusColor())} />
        )}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
        {target && (
          <p className="text-xs text-muted-foreground mt-1">
            Target: {target}
          </p>
        )}
        {change !== undefined && (
          <div className={cn("flex items-center gap-1 text-xs mt-1", getChangeColor())}>
            {getChangeIcon()}
            <span>{Math.abs(change)}%</span>
            <span className="text-muted-foreground">vs last period</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
