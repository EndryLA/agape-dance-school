import { Component } from '@angular/core';
import {HeroSectionComponent} from "./sections/hero-section/hero-section.component";

@Component({
  selector: 'app-collaborations-page',
  imports: [
      HeroSectionComponent
  ],
  templateUrl: './collaborations-page.component.html',
  styleUrl: './collaborations-page.component.scss',
})
export class CollaborationsPageComponent {

}
