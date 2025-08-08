import {Component, LOCALE_ID} from '@angular/core';
import {ProductService} from '../../services/product/product.service';
import {DecimalPipe} from '@angular/common';
import { registerLocaleData } from '@angular/common';
import localeVi from '@angular/common/locales/vi';

registerLocaleData(localeVi);

@Component({
  selector: 'app-cart',
  imports: [
    DecimalPipe
  ],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
  providers: [
    { provide: LOCALE_ID, useValue: 'vi' }
  ]
})
export class CartComponent {


  constructor(public productService: ProductService) {
  }


}
