import { Link } from "@tanstack/react-router"
import { CheckIcon } from "lucide-react"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { PathStats } from "@/lib/learner"

export function PathCard({ stats }: { stats: PathStats }) {
  const { path, done, total } = stats
  return (
    <Card className="relative rounded-2xl transition-shadow hover:ring-foreground/25">
      <CardHeader>
        <CardTitle>
          <Link
            to="/paths/$path"
            params={{ path: path.slug }}
            className="after:absolute after:inset-0"
          >
            {path.title}
          </Link>
        </CardTitle>
        <CardDescription>{path.summary}</CardDescription>
        <CardAction>
          {done === total && (
            <CheckIcon className="size-4 text-ok" aria-label="Done" />
          )}
        </CardAction>
      </CardHeader>
      <CardFooter className="mt-auto gap-3 text-xs text-muted-foreground">
        <span>{path.lang}</span>
        <span>{total} lessons</span>
        <Progress
          value={(done / total) * 100}
          aria-label={`${path.title} progress`}
          className="ml-auto w-14 flex-nowrap items-center [&_[data-slot=progress-track]>*]:bg-ok"
        />
        <span className="font-mono tabular-nums">
          {done}/{total}
        </span>
      </CardFooter>
    </Card>
  )
}
