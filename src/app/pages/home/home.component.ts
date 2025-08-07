import { Component } from '@angular/core';
import {ItemModel} from '../../../models/item.model';
import {MatIcon} from '@angular/material/icon';
import {Router} from '@angular/router';
import {ProductService} from '../../services/product/product.service';
import {CardComponent} from '../../component/card/card.component';

@Component({
  selector: 'app-home',
  imports: [
    CardComponent,

  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  productList: ItemModel[] = []

  constructor(private router:Router , private productService: ProductService) {
    console.log(this.productService.productList);
    this.productList=this.productService.productList;

  }







}
