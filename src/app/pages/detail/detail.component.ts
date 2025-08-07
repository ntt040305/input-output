import {Component, Input} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {ProductService} from '../../services/product/product.service';
import {ItemModel} from '../../../models/item.model';

@Component({
  selector: 'app-detail',
  imports: [],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss'
})
export class DetailComponent {

  productDetail!: ItemModel
  @Input() product!:ItemModel

  constructor(private activatedRoute: ActivatedRoute, public productService: ProductService)
  {
    let {id}= this.activatedRoute.snapshot.params;
    // console.log(id);
    this.productDetail = this.productService.getDetailProduct(id)
    // console.log(productDetail);
    // @ts-ignore
    this.product=this.productService.addProductToCart(id)
  }
  addToCart(id:string) {
    this.productService.addProductToCart(id)
  }



  }

