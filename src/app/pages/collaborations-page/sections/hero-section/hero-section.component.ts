import { Component } from '@angular/core';
import {ButtonComponent} from "../../../../shared/ui/button/button.component";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-hero-section',
    imports: [
        ButtonComponent,
        RouterLink
    ],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
})
export class HeroSectionComponent {

}
