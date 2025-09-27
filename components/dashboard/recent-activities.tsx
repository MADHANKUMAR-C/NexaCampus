"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { formatDistanceToNow } from "date-fns"

interface Activity {
  id: string
  type: string
  message: string
  timestamp: Date
  user: string
}

interface RecentActivitiesProps {
  activities: Activity[]
}

const activityTypeColors: Record<string, string> = {
  admission: "bg-blue-100 text-blue-800",
  fee: "bg-green-100 text-green-800",
  exam: "bg-orange-100 text-orange-800",
  library: "bg-purple-100 text-purple-800",
  placement: "bg-pink-100 text-pink-800",
  default: "bg-gray-100 text-gray-800",
}

export function RecentActivities({ activities }: RecentActivitiesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Recent Activities</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-80">
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/30">
                <Badge variant="secondary" className={activityTypeColors[activity.type] || activityTypeColors.default}>
                  {activity.type}
                </Badge>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground font-medium">{activity.message}</p>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-xs text-muted-foreground">by {activity.user}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
