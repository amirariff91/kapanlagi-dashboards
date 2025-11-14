import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface StatusBadgeProps {
  status: 'green' | 'yellow' | 'red'
  label: string
  size?: 'sm' | 'md' | 'lg'
}

export function StatusBadge({ status, label, size = 'md' }: StatusBadgeProps) {
  const getStatusStyles = () => {
    switch (status) {
      case 'green':
        return 'bg-green-100 text-green-800 border-green-300'
      case 'yellow':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'red':
        return 'bg-red-100 text-red-800 border-red-300'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getSizeClass = () => {
    switch (size) {
      case 'sm':
        return 'text-xs px-2 py-0.5'
      case 'lg':
        return 'text-base px-4 py-1.5'
      default:
        return 'text-sm px-3 py-1'
    }
  }

  return (
    <Badge
      variant="outline"
      className={cn(
        "font-medium border",
        getStatusStyles(),
        getSizeClass()
      )}
    >
      <span className={cn(
        "inline-block w-2 h-2 rounded-full mr-2",
        status === 'green' && 'bg-green-500',
        status === 'yellow' && 'bg-yellow-500',
        status === 'red' && 'bg-red-500'
      )} />
      {label}
    </Badge>
  )
}
