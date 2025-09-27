"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock } from "lucide-react"
import { format } from "date-fns"

interface Event {
  id: string
  title: string
  date: Date
  type: string
  description: string
}

interface UpcomingEventsProps {
  events: Event[]
}

const eventTypeColors: Record<string, string> = {
  exam: "bg-red-100 text-red-800",
  event: "bg-blue-100 text-blue-800",
  placement: "bg-green-100 text-green-800",
  default: "bg-gray-100 text-gray-800",
}

export function UpcomingEvents({ events }: UpcomingEventsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Upcoming Events
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {events.map((event) => (
            <div key={event.id} className="flex items-start space-x-3 p-3 rounded-lg border border-border">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex flex-col items-center justify-center">
                  <span className="text-xs font-medium text-primary">{format(event.date, "MMM")}</span>
                  <span className="text-sm font-bold text-primary">{format(event.date, "d")}</span>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm font-medium text-foreground truncate">{event.title}</h4>
                  <Badge variant="secondary" className={eventTypeColors[event.type] || eventTypeColors.default}>
                    {event.type}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{event.description}</p>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Clock className="h-3 w-3 mr-1" />
                  {format(event.date, "PPP")}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
