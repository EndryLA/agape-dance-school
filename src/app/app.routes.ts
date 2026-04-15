import { Routes } from '@angular/router';
import { LandingPageComponent } from './pages/landing-page/landing-page.component';
import {CollaborationsPageComponent} from "./pages/collaborations-page/collaborations-page.component";
import {CoursesPageComponent} from "./pages/courses-page/courses-page.component";
import {CourseDetailPageComponent} from "./pages/course-detail-page/course-detail-page.component";

export const routes: Routes = [
    {path:'', component:LandingPageComponent},
    {path:'cours', component:CoursesPageComponent},
    {path:'cours/:id', component:CourseDetailPageComponent},
    {path:'collaborations',component:CollaborationsPageComponent}
];
