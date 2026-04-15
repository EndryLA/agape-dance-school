import {ProductType} from "./enums/product-type.interface";
import {Season} from "./season.interface";
import {Course} from "./course.interface";

export interface Product {
    _id: string;
    name: string;
    description: string;
    priceInCents: number;
    type: ProductType;
    season: Season;
    course?: Course;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}