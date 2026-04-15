import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {CourseService} from '../../core/services/course.service';
import {ProductService} from '../../core/services/product.service';
import {ProductCardComponent} from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-course-detail-page',
  imports: [ProductCardComponent, RouterLink],
  templateUrl: './course-detail-page.component.html',
  styleUrl: './course-detail-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly courseService = inject(CourseService);
  private readonly productService = inject(ProductService);

  private readonly params = toSignal(this.route.paramMap);
  protected readonly courseId = computed(() => this.params()?.get('id') ?? '');

  private readonly courses = toSignal(this.courseService.getAll(), {initialValue: []});
  private readonly allProducts = toSignal(this.productService.getAll(), {initialValue: []});

  protected readonly products = toSignal(this.productService.getByCourseId(this.courseId()), {initialValue: []});

  protected readonly course = computed(() =>
    this.courses().find(c => c._id === this.courseId())
  );


}
