import majorsData from "../data/majors.json";

export type Major = {
    id: string;
    name: string;
    score: number;
    tuition: string;
    description: string;
};

export const SCHOOL_NAME = majorsData.school;
export const YEAR = majorsData.year;
export const MAJORS: Major[] = majorsData.majors;

export function findMajorByName(name: string): Major | undefined {
    const lower = name.toLowerCase();
    return MAJORS.find(m => m.name.toLowerCase().includes(lower));
}
