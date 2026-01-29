"use client"

import { BookOpen, Clock } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { LectureBlueprint } from "@/lib/schemas"

interface LectureNavigatorProps {
  onSeek: (timestamp: string) => void
  blueprint: LectureBlueprint
}

export function LectureNavigator({ onSeek, blueprint }: LectureNavigatorProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 p-4 border-b border-border">
        <BookOpen className="h-4 w-4 text-primary" />
        <h2 className="font-semibold text-sm">Lecture Blueprint</h2>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-2">
          <Accordion type="multiple" defaultValue={["section-1"]} className="w-full">
            {blueprint.sections.map((section) => (
              <AccordionItem
                key={section.id}
                value={section.id}
                className="border-border"
              >
                <AccordionTrigger className="text-sm font-medium hover:no-underline py-3 px-2">
                  {section.title}
                </AccordionTrigger>
                <AccordionContent className="px-2">
                  <ScrollArea className="max-h-[200px] min-h-0 w-full rounded-md border p-2">
                    <div className="flex flex-col gap-1">
                      {section.subsections.map((sub) => (
                        <div
                          key={sub.id}
                          className="flex items-center justify-between gap-2 rounded-md px-2 py-2 hover:bg-secondary/50 transition-colors"
                        >
                          <span className="text-sm text-muted-foreground truncate flex-1">
                            {sub.title}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onSeek(sub.timestamp)}
                            className="h-7 px-2 text-xs font-mono text-primary hover:text-primary hover:bg-primary/10 shrink-0"
                          >
                            <Clock className="h-3 w-3 mr-1" />
                            {sub.timestamp}
                          </Button>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </ScrollArea>
    </div>
  )
}
