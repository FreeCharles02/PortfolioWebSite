//import { GithubIcon } from '@primeicons/react/github';
import { Globe } from '@primeicons/react';
import { Avatar } from '@primereact/ui/avatar';
import { Button } from '@primereact/ui/button';
import { Card } from '@primereact/ui/card';

interface ProjectCardProps {
    imageSrc: string;
    name: string;
    description: string;
    githubLink: string;
    repoLink: string;
}

const ProjectCard = ({ imageSrc, name, description, githubLink, repoLink }: ProjectCardProps) => {
    return (
        <div>
            <Card.Root className="w-60 mx-auto overflow-hidden">
                <Card.Header className="relative">
                    <img
                        className="block w-full h-auto"
                        alt={name}
                        src={imageSrc}
                    />
                </Card.Header>
                <Card.Body className="pt-16!">
                    <Card.Caption>
                        <Card.Title className="font-bold! text-xl!">{name}</Card.Title>
                    </Card.Caption>
                    <Card.Content className="space-y-4">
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