import {Component, inject} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {RouterOutlet} from '@angular/router';
import {HeaderComponent} from './component/header/header.component';
import {FooterComponent} from './component/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [MatIconModule, RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  // dialog = inject(MatDialog);
  //
  // openDialog() {
  //   this.dialog.open(DialogComponent, {
  //
  //     data: {
  //       cartListInApp: this.cartList,
  //     },
  //   });
  // }
  //
  // title = 'webetf';
  //
  // cartList: ItemModel[] = [];
  // addItem (newItem:ItemModel): void {
  //   this.cartList.push(newItem);
  //   console.log(this.cartList);
  // }

}
