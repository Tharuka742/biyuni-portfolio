import { Boxes, ClipboardCheck, HeartPulse, Leaf, Stethoscope, Workflow } from 'lucide-react'
import { useState } from 'react'
import type { Project } from '../../types/portfolio'

const design = {
  cinnamon: { Icon: Workflow, label: 'Cinna Ceylon project illustration' },
  habit: { Icon: HeartPulse, label: 'HabitMind project illustration' },
  fitpulse: { Icon: Stethoscope, label: 'FitPulse project illustration' },
  stock: { Icon: Boxes, label: 'SmartStock project illustration' },
  task: { Icon: ClipboardCheck, label: 'Task Manager Agent project illustration' },
  waste: { Icon: Leaf, label: 'ZeroWaste design illustration' },
}

export function ProjectVisual({ project }: { project: Project }) {
  const cover = project.images[0]
  const [failedImage, setFailedImage] = useState<string>()
  if (cover && cover.src !== failedImage) {
    return (
      <div className="project-cover">
        <img src={cover.src} srcSet={cover.srcSet} sizes="(max-width: 740px) 90vw, 500px"
          alt={cover.alt} loading="lazy" decoding="async" width={cover.width} height={cover.height}
          onError={() => setFailedImage(cover.src)} />
      </div>
    )
  }

  const { Icon, label } = design[project.visual]
  return (
    <div className={`project-art art-${project.visual}`} role="img" aria-label={label}>
      <span className="art-ring art-ring-outer" aria-hidden="true" />
      <span className="art-ring art-ring-inner" aria-hidden="true" />
      <span className="art-tile art-tile-back" aria-hidden="true" />
      <span className="art-tile art-tile-front" aria-hidden="true"><Icon strokeWidth={1.4} /></span>
      <span className="art-point art-point-one" aria-hidden="true" />
      <span className="art-point art-point-two" aria-hidden="true" />
      <span className="art-label" aria-hidden="true">Project illustration</span>
    </div>
  )
}
