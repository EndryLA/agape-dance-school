import {Instructor} from "./instructor.interface";
import {DayOfWeek} from "./enums/day-of-week.interface";
import {Season} from "./season.interface";

export interface Course {
    _id: string;
    name: string;
    description: string;
    imageUrl: string;
    startTime: string;
    durationInMinutes: number;
    dayOfWeek: DayOfWeek;
    instructor: Instructor;
    season: Season;
    createdAt: string;
    updatedAt: string;
}