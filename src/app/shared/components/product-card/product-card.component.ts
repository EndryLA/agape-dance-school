import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {Product} from "../../../core/models/product.interface";
import {ButtonComponent} from "../../ui/button/button.component";

@Component({
  selector: 'app-product-card',
  imports: [ButtonComponent],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardComponent {
  product = input.required<Product>();
}
