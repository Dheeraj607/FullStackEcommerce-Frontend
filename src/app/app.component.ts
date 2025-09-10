import { Component } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';   // 👈 add this
import { ProductListComponent } from './components/product-list/product-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HttpClientModule, ProductListComponent],   // 👈 add HttpClientModule here
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'ecommerce-frontend';
}
