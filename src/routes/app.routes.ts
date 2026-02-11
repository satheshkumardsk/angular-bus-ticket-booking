import { Route } from '@angular/router';
import { SearchComponent } from '../components/search/search.component';
import { SelectSeatsComponent } from '../components/select-seats/select-seats.component';
import { BookComponent } from '../components/book/book.component';

export const appRoutes: Route[] = [
  {
    path: '',
    component: SearchComponent,
  },
  {
    path: 'book/:id',
    component: SelectSeatsComponent,
  },
  {
    path: 'booking/:id',
    component: BookComponent,
  },
];
