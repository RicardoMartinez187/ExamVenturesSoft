import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../header/header.component';
import { TableComponent } from '../table/table.component';
import { MenuComponent } from '../menu/menu.component';
import { BrandComponent } from '../brand/brand.component';
import { DetailComponent } from '../detail/detail.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-main',
  imports: [
    CommonModule,
    HeaderComponent,
    TableComponent,
    MenuComponent,
    BrandComponent,
    DetailComponent,
    FooterComponent
  ],
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class MainComponent {}
