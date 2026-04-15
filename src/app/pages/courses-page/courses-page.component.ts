import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {CourseService} from '../../core/services/course.service';
import {Course} from '../../core/models/course.interface';
import {CourseCardComponent} from '../../shared/components/course-card/course-card.component';
import {ButtonComponent} from '../../shared/ui/button/button.component';
import {FaqComponent, FaqItem} from '../../shared/components/faq/faq.component';

@Component({
  selector: 'app-courses-page',
  imports: [CourseCardComponent, ButtonComponent, FaqComponent],
  templateUrl: './courses-page.component.html',
  styleUrl: './courses-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CoursesPageComponent {
  private readonly courseService = inject(CourseService);

  protected readonly courses = toSignal(this.courseService.getAll(), {initialValue: [] as Course[]});

  protected readonly steps = [
    {title: 'Choisis ton cours', text: 'Explore les styles disponibles et trouve le cours qui te correspond selon ton niveau et ta disponibilité.'},
    {title: 'Choisis ta formule', text: 'Séance unique, trimestre ou année complète — sélectionne la formule qui te convient.'},
    {title: "C'est parti !", text: "Paie en ligne via HelloAsso et reçois ta confirmation par email avec toutes les infos."},
  ];

  protected readonly faq: FaqItem[] = [
    {
      question: "Faut-il avoir de l'expérience en danse pour s'inscrire ?",
      answer: "Non, la plupart de nos cours sont ouverts à tous les niveaux. Chaque fiche cours indique le niveau recommandé. Nos professeurs adaptent les exercices pour que chacun progresse à son rythme.",
    },
    {
      question: 'Comment fonctionne le paiement sur HelloAsso ?',
      answer: "HelloAsso est une plateforme de paiement sécurisée dédiée aux associations. Le paiement se fait par carte bancaire. Une contribution optionnelle à HelloAsso te sera proposée — tu peux la décocher si tu le souhaites.",
    },
    {
      question: "Peut-on essayer un cours avant de s'inscrire ?",
      answer: "Oui ! Nous proposons un cours d'essai gratuit pour les nouveaux élèves. Contacte-nous avant de t'inscrire pour réserver ta place d'essai.",
    },
    {
      question: "Les cours ont-ils lieu toute l'année ?",
      answer: "Les cours suivent le calendrier scolaire, de septembre à juin. Nous organisons également des stages intensifs pendant certaines vacances scolaires.",
    },
    {
      question: 'Agape Dance School est-elle vraiment 100% chrétienne ?',
      answer: "Oui, notre école est fondée sur des valeurs chrétiennes : foi, excellence, communauté et passion. Nos cours sont ouverts à tous, croyants ou non, dans un esprit de bienveillance et de respect mutuel.",
    },
  ];
}
