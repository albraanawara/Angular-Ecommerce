import { Routes } from '@angular/router';
import { Slider } from './slider/slider';
import { Products } from './products/products';
import { Contact } from './contact/contact';

export const routes: Routes = [

  { path: 'home', component: Slider },
  { path: 'products', component: Products },
  { path: 'contact', component: Contact },

  { path: '', redirectTo: 'home', pathMatch: 'full' }

];
