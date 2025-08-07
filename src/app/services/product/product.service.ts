import { Injectable } from '@angular/core';
import {ItemModel} from '../../../models/item.model';
import {get} from 'node:http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() {
  }

  cartList: ItemModel[] = []
  productList: ItemModel[] = [
    {
      id: '1',
      title: `13DE MARZO T-SHIRT 01`,
      description: '13DE MARZO',
      image: `https://eteft.com/cdn/shop/products/z4257976874556_4be3362314e8be7ce00f5e91762a727b.jpg?v=1681273732&width=1946`,
      price: '6.200.000 ₫ ',
      quantity: 0,
    },
    {
      id: '2',
      title: `13DE MARZO T-SHIRT 001`,
      description: `13DE MARZO`,
      image: `https://eteft.com/cdn/shop/files/allover-smiley-palda-bear-hoodie-white-13-de-marzo-204960-2048x.jpg?v=1712031676&width=1946`,
      price: `4.200.000 ₫`,
      quantity: 0,
    },
    {
      id: '3',
      title: `13DE MARZO JACKET 002`,
      description: `13DE MARZO`,
      image: `https://eteft.com/cdn/shop/products/329691381_863461148076044_5803656714696710658_n.jpg?v=1677251465&width=1946`,
      price: `4.400.000 ₫`,
      quantity: 0,
    },
    {
      id: '4',
      title: `13DE MARZO T-SHIRT 016`,
      description: `13DE MARZO`,
      image: `https://eteft.com/cdn/shop/files/z4313826077324_562919528dbb4922b30e72960f21f012.jpg?v=1683104263&width=1946`,
      price: `3.700.000 ₫`,
      quantity: 0,
    },
    {
      id: '5',
      title: `13DE MARZO T-SHIRT 017`,
      description: `13DE MARZO`,
      image: `https://eteft.com/cdn/shop/files/z5678312607978_bd16d215d77c4611a7ac00f49fe0dba4.jpg?v=1722227962`,
      price: '2.500.000₫',
      quantity: 0,
    },
    {
      id: '6',
      title: 'NIKE AIR FORCE 1',
      description: `NIKE`,
      image: `https://cms-cdn.thesolesupplier.co.uk/2022/06/nike-air-force-1-low-white-grey-ribbon-dx8967-100_w672_h672_pad_.jpeg.webp`,
      price: `2.900.000 ₫`,
      quantity: 0,
    },
    {
      id: '7',
      title: `NIKE AIR ZOOM VOMERO SNEAKER 01`,
      description: `NIKE`,
      image: `https://eteft.com/cdn/shop/files/23785825_53763272_2048.jpg?v=1736391835&width=533`,
      price: `2.900.000 ₫`,
      quantity: 0,
    },
    {
      id: '8',
      title: `NIKE JORDAN 1 LOW REVERSE BRED`,
      description: `NIKE`,
      image: `https://eteft.com/cdn/shop/products/259228683_981453179123493_6946037498674512907_n.png?v=1665219720`,
      price: `2.200.000 ₫`,
      quantity: 0,
    },
    {
      id: '9',
      title: `OFF-WHITE T-SHIRT 03`,
      description: `OFFWHITE`,
      image: `https://eteft.com/cdn/shop/files/z5063551231903_5133b50766702e2112e6157aeb684fb7.jpg?v=1705027297&width=1445`,
      price: `5.900.000 ₫`,
      quantity: 0,
    },
    {
      id: '10',
      title: `CELINET-SHIRT 02`,
      description: `CELINE`,
      image: `https://eteft.com/cdn/shop/files/z5743203570222_edd81ef81666628f00952e6b05921ddd.png?v=1723980725&width=1946`,
      price: `10.500.000 ₫`,
      quantity: 0,
    },
    {
      id: '11',
      title: `ADIDAS JACKET 01`,
      description: `ADIDAS`,
      image: `https://eteft.com/cdn/shop/files/z5241582496787_8d9991b4387aadb3e8c9e38fbfccb440.jpg?v=1710227075`,
      price: `2.100.000 ₫`,
      quantity: 0,
    },
    {
      id: '12',
      title: `ADIDAS NEO VL COURT BLACK`,
      description: `ADIDAS`,
      image: `https://eteft.com/cdn/shop/files/z5552882258130_934a1395a273f5f8a96552526076a5c6.png?v=1718767273`,
      price: `1.760.000 ₫`,
      quantity: 0,
    },
    {
      id: '13',
      title: `ADIDAS OG ADIFOM SUPERSTAR`,
      description: `ADIDAS`,
      image: `https://eteft.com/cdn/shop/files/z5235418592737_a3e19208bb6ccb9d5e5f2698f3ff54e4.png?v=1710058814`,
      price: `1.790.000 ₫`,
      quantity: 0,
    },
    {
      id: '14',
      title: `GUCCI SNEAKER 02`,
      description: `GUCCI`,
      image: `https://eteft.com/cdn/shop/products/gcbee_b1ef712f-a849-4960-a3c5-5493c3507525.png?v=1664792111`,
      price: `14.200.000 ₫`,
      quantity: 0,
    },
    {
      id: '15',
      title: `GUCCI T-SHIRT 15`,
      description: `GUCCI`,
      image: `https://eteft.com/cdn/shop/products/WeChatImage_20230210164623.png?v=1676023803`,
      price: `12.000.000 ₫`,
      quantity: 0,
    },
    {
      id: '16',
      title: `GUCCI GLASSES 098`,
      description: `GUCCI`,
      image: `https://eteft.com/cdn/shop/files/z5507031046398_9051edc58be25c2c8c8080a002d154b9.jpg?v=1717498037`,
      price: `5.300.000 ₫`,
      quantity: 0,
    },
  ]

  getDetailProduct(id: string): ItemModel {
    let product = this.productList.find(item => item.id === id);
    if (product) {
      return product;
    } else {
      return {} as ItemModel;
    }
  }

  getTongTien(): number {
    return this.cartList.reduce((total, product) => {
      const numericPrice = Number(product.price.replace(/[^\d]/g, '')); // Chuyển '6.200.000 ₫' -> 6200000
      return total + numericPrice * product.quantity;
    }, 0);
  }



  addProductToCart(id: string) {
    let product = this.productList.find(item => item.id === id);
    if (product) {
      let productInCart = this.cartList.find(itemCart => product.id === itemCart.id)
      if (productInCart) {
        product.quantity += 1;
      } else {

        product.quantity += 1;
        this.cartList.push(product);
      }
      console.log(this.cartList);


    }


  }
}
