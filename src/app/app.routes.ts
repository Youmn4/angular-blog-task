import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Posts } from './posts/posts';
import { PostDetailsComponent } from './post-details/post-details';
import { AddPost } from './add-post/add-post';
import { About } from './about/about';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'posts', component: Posts },
  { path: 'posts/:id', component: PostDetailsComponent },
  { path: 'add-post', component: AddPost },
  { path: 'about', component: About },
  { path: '**', component: NotFound }
];