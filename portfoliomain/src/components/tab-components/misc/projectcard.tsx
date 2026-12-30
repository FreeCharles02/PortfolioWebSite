import { Globe } from '@primeicons/react';
import { Button } from '@primereact/ui/button';
import { Card } from '@primereact/ui/card';
import { Tag } from '@primereact/ui/tag';

interface ProjectCardProps {
    imageSrc?: string;
    videoSrc?: string;
    videoClassName?: string;
    name: string;
    description: string;
    githubLink: string;
    repoLink: string;
    tags?: string[];
}

const ProjectCard = ({ imageSrc, videoSrc, videoClassName = '', name, description, githubLink, repoLink, tags = [] }: ProjectCardProps) => {
    return (
        <div className="h-100">
            <Card.Root className="project-card-wrapper mx-auto overflow-hidden h-100 mt-2">
                <Card.Header className="relative">
                    {videoSrc ? (
                        <video
                            className={`block w-full project-card-image object-cover ${videoClassName}`}
                            aria-label={name}
                            src={videoSrc}
                            autoPlay
                            loop
                            muted
                            playsInline
                        />
                    ) : (
                        <img
                            className="block w-full project-card-image object-cover"
                            alt={name}
                            src={imageSrc}
                        />
                    )}
                </Card.Header>
                <Card.Body className="pt-16!">
                    <Card.Caption className="min-h-14">
                        <Card.Title className="font-bold! text-xl!">{name}</Card.Title>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {tags.map((tag) => (
                                <Tag key={tag} className="project-tag">
                                    {tag}
                                </Tag>
                            ))}
                        </div>
                    </Card.Caption>
                    <Card.Content className="project-card-description space-y-4 overflow-y-auto">
                        <p>{description}</p>
                    </Card.Content>
                    <Card.Footer className="flex items-center gap-2 mt-4">
                        <Button className="flex-1" severity="secondary" variant="outlined" onClick={() => window.open(githubLink, '_blank')}>
                            GitHub
                        </Button>
                        <Button className="flex-1" onClick={() => window.open(repoLink, '_blank')}>
                            <Globe />
                            Repo
                        </Button>
                    </Card.Footer>
                </Card.Body>
            </Card.Root>
        </div>
    )
}

export default ProjectCard;