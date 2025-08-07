import {Component, Input} from '@angular/core';
import {ItemModel} from '../../../models/item.model';
import {Router} from '@angular/router';
import {MatIcon} from '@angular/material/icon';
import {ProductService} from '../../services/product/product.service';

@Component({
  selector: 'app-card',
    imports: [
        MatIcon
    ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  constructor( private router: Router,
  private productService: ProductService,) {

  }

  @Input() product!:ItemModel

  navigateToDetail(id:string) {
    this.router.navigate(['/detail',id]).then();
  }

  addToCart(id:string) {
    this.productService.addProductToCart(id)
  }
}
