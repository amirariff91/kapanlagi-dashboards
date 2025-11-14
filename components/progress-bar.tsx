import { cn } from "@/lib/utils"

interface ProgressBarProps {
  value: number
  max: number
  label?: string
  showPercentage?: boolean
  color?: 'green' | 'yellow' | 'red' | 'blue' | 'orange'
  size?: 'sm' | 'md' | 'lg'
}

export function ProgressBar({
  value,
  max,
  label,
  showPercentage = true,
  color = 'blue',
  size = 'md'
}: ProgressBarProps) {
  const percentage = Math.min(Math.round((value / max) * 100), 100)

  const getColorClass = () => {
    switch (color) {
      case 'green':
        return 'bg-green-500'
      case 'yellow':
        return 'bg-yellow-500'
      case 'red':
        return 'bg-red-500'
      case 'orange':
        return 'bg-orange-500'
      default:
        return 'bg-blue-500'
    }
  }

  const getHeightClass = () => {
    switch (size) {
      case 'sm':
        return 'h-2'
      case 'lg':
        return 'h-4'
      default:
        return 'h-3'
    }
  }

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-muted-foreground">{label}</span>
          {showPercentage && (
            <span className="text-sm font-medium">{percentage}%</span>
          )}
        </div>
      )}
      <div className={cn("w-full bg-gray-200 rounded-full overflow-hidden", getHeightClass())}>
        <div
          className={cn("h-full rounded-full transition-all duration-300 ease-in-out", getColorClass())}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex justify-between items-center mt-1">
        <span className="text-xs text-muted-foreground">{value.toLocaleString()}</span>
        <span className="text-xs text-muted-foreground">{max.toLocaleString()}</span>
      </div>
    </div>
  )
}
