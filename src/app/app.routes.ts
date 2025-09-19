import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';

import { NotFoundError } from 'rxjs';    



export const routes: Routes = [
{path: '', component: Home, pathMatch: 'full'},
{path: 'about', component: About},
{path: 'contact', component: Contact},
{path: '**',component:NotFoundError}

];
