import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Product } from './pages/product/product';
import { News } from './pages/news/news';
import { Contact } from './pages/contact/contact';
import { Detail } from './pages/product/detail/detail';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'trang-chu',
        pathMatch: 'full'
    },
    {
        path: 'trang-chu',
        component: Home
    },
    {
        path: 'san-pham',
        component: Product
    },
    {
        path: 'san-pham/:id',
        component: Detail
    },
    {
        path: 'tin-tuc',
        component: News
    },
    {
        path: 'lien-he',
        component: Contact
    },
    {
        path: '**',
        redirectTo: 'trang-chu',
        pathMatch: 'full'
    }
];
