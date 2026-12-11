
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  ExternalLink,
  Github,
  Play,
  X,
  Code2,
  Layers3,
} from "lucide-react";

import { useEffect, useState } from "react";

interface Project {
  title: string;
  description: string;
  tech: string[];
  category: string;
  status: string;
  demoUrl?: string;
  githubUrl?: string;
  features?: string[];
  images?: string[];
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal = ({
  project,
  isOpen,
  onClose,
}: ProjectModalProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = project?.images?.filter(Boolean) ?? [];

  // Reset image navigation whenever another project opens.
  useEffect(() => {
    if (isOpen) {
      setCurrentImageIndex(0);
    }
  }, [project?.title, isOpen]);

  const openExternalLink = (url?: string) => {
    if (!url) return;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!project) return null;

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto gradient-glass border-border p-0">

        {/* Header */}
        <DialogHeader className="p-6 pb-2">
          <div className="flex justify-between items-start gap-4">

            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">
                  {project.status}
                </Badge>

                <Badge variant="outline">
                  {project.category}
                </Badge>
              </div>

              <DialogTitle className="text-2xl md:text-3xl font-bold gradient-primary bg-clip-text text-transparent">
                {project.title}
              </DialogTitle>

              <DialogDescription className="text-sm md:text-base leading-relaxed max-w-3xl">
                {project.description}
              </DialogDescription>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X className="h-5 w-5" />
            </Button>

          </div>
        </DialogHeader>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 p-6 pt-4">

          {/* Project Preview */}
          <div className="space-y-4">

            <div className="relative aspect-video rounded-xl overflow-hidden border border-border bg-secondary">

              {images.length > 0 ? (
                <img
                  src={images[currentImageIndex]}
                  alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-background via-secondary to-background">

                  <div className="p-5 rounded-2xl border border-border bg-background/50">
                    <Layers3 className="w-12 h-12 text-primary" />
                  </div>

                  <div className="text-center px-6">
                    <h3 className="text-xl font-semibold">
                      {project.title}
                    </h3>

                    <p className="text-sm text-muted-foreground mt-2">
                      Project preview is currently unavailable.
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-2">
                    {project.tech.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                </div>
              )}

            </div>

            {/* Image Navigation */}
            {images.length > 1 && (
              <div className="flex justify-center gap-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Show screenshot ${index + 1}`}
                    aria-current={
                      index === currentImageIndex ? "true" : undefined
                    }
                    onClick={() => setCurrentImageIndex(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentImageIndex
                        ? "w-7 bg-primary"
                        : "w-2 bg-muted-foreground/40 hover:bg-primary/60"
                    }`}
                  />
                ))}
              </div>
            )}

            {/* External Actions */}
            {(project.demoUrl || project.githubUrl) && (
              <div className="flex flex-wrap gap-3">

                {project.demoUrl && (
                  <Button
                    className="flex-1 glow-hover"
                    onClick={() => openExternalLink(project.demoUrl)}
                  >
                    <Play className="mr-2 h-4 w-4" />
                    Live Demo
                  </Button>
                )}

                {project.githubUrl && (
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => openExternalLink(project.githubUrl)}
                  >
                    <Github className="mr-2 h-4 w-4" />
                    Source Code
                  </Button>
                )}

              </div>
            )}

            {!project.demoUrl && !project.githubUrl && (
              <p className="text-sm text-muted-foreground text-center py-3">
                Public demo and source repository are not available.
              </p>
            )}

          </div>

          {/* Project Information */}
          <div className="space-y-7">

            {/* Technology Stack */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Code2 className="w-5 h-5 text-primary" />

                <h3 className="font-semibold text-lg">
                  Technology Stack
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="px-3 py-1 transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </section>

            <div className="h-px bg-border" />

            {/* Key Features */}
            {project.features && project.features.length > 0 && (
              <section>
                <h3 className="font-semibold text-lg mb-4">
                  Key Features
                </h3>

                <ul className="space-y-3">
                  {project.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 mt-2 rounded-full bg-primary shrink-0" />

                      <span className="leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="h-px bg-border" />

            {/* Project Classification */}
            <section className="rounded-xl border border-border p-5 bg-secondary/30">
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                Project Classification
              </p>

              <h4 className="font-semibold text-base">
                {project.category}
              </h4>

              <p className="text-sm text-muted-foreground mt-2">
                Development status: {project.status}
              </p>
            </section>

          </div>
        </div>

      </DialogContent>
    </Dialog>
  );
};

export default ProjectModal;
