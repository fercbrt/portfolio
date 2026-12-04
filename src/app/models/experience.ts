import { ContentSection } from './content';

export interface Experience {
    id: number;
    company: string;
    position: string;
    description: string;
    startDate: string;
    endDate?: string | null;
    technologies: string[];
    sections?: ContentSection[];
}