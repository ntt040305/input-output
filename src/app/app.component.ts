import {Component, inject} from '@angular/core';
import {HeaderComponent} from './header/header.component';
import {MainComponent} from './main/main.component';
import {FooterComponent} from './footer/footer.component';
import {MatIconModule} from '@angular/material/icon';
import {ItemModel} from '../models/item.model';
import {MatDialog} from '@angular/material/dialog';
import {DialogComponent} from './dialog/dialog.component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, MainComponent, FooterComponent, MatIconModule, MainComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  dialog = inject(MatDialog);

  openDialog() {
    this.dialog.open(DialogComponent, {
      data: {
        cartListInApp: this.cartList,
      },
    });
  }

  title = 'webetf';

  cartList: ItemModel[] = [];
  addItem (newItem:ItemModel): void {
    this.cartList.push(newItem);
    console.log(this.cartList);
  }
  productList: ItemModel[] = [
    {
      id: 1,
      title: `13DE MARZO T-SHIRT 01`,
      description: '13DE MARZO',
      image: `https://eteft.com/cdn/shop/products/z4257976874556_4be3362314e8be7ce00f5e91762a727b.jpg?v=1681273732&width=1946`,
      price: '6.200.000 ₫ ' ,
    },
    {
      id: 2,
      title: `13DE MARZO T-SHIRT 001`,
      description: `13DE MARZO`,
      image: `https://eteft.com/cdn/shop/files/allover-smiley-palda-bear-hoodie-white-13-de-marzo-204960-2048x.jpg?v=1712031676&width=1946`,
      price: `4.200.000 ₫`,
    },
    {
      id: 3,
      title: `13DE MARZO JACKET 002`,
      description: `13DE MARZO`,
      image: `https://eteft.com/cdn/shop/products/329691381_863461148076044_5803656714696710658_n.jpg?v=1677251465&width=1946`,
      price: `4.400.000 ₫`,
    },
    {
      id: 4,
      title: `13DE MARZO T-SHIRT 016`,
      description: `13DE MARZO`,
      image: `https://eteft.com/cdn/shop/files/z4313826077324_562919528dbb4922b30e72960f21f012.jpg?v=1683104263&width=1946`,
      price: `3.700.000 ₫`,
    },

  ]
}
