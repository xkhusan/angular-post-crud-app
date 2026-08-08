import { Routes } from '@angular/router';
import { PostList } from './components/post-list/post-list';
import { PostItem } from './components/post-item/post-item';
import { PostForm } from './components/post-form/post-form';
import { Home } from './pages/home/home';

export const routes: Routes = [{
    path: '', component: Home,
}, {
    path: 'post', component: PostList,
}, {
    path: 'post/show/:id', component: PostItem,
}, {
    path: 'post/edit/:id', component: PostForm,
}, {
    path: 'post/create', component: PostForm,
}];