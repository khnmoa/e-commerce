import { Report } from './core/services/report';
import { EditProduct } from './admin/edit-product/edit-product';
import { adminGuard } from './core/guards/admin-guard';
import { AddCategory } from './admin/add-category/add-category';

import { TestimonialsListComponent } from './pages/testimonials/testimonial-list/testimonial-list';
import { TestimonialForm } from './pages/testimonials/testimonial-form/testimonial-form';

import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { LoginComponent } from './pages/auth/login/login';
import { RegisterComponent } from './pages/auth/register/register';
import { ProductsListComponent } from './pages/products/product-list/product-list';
import { ProductDetailComponent } from './pages/products/product-detail/product-detail';
import { CartPageComponent } from './pages/cart/cart-page/cart-page';
import { CheckoutPageComponent } from './pages/checkout/checkout-page/checkout-page';
import { Order } from './pages/orders/order-list/order-list';
import { OrderDetail } from './pages/orders/order-detail/order-detail';
import { ContactPageComponent } from './pages/contact/contact-page/contact-page';
import { Faq } from './pages/faq/faq';
import { AboutComponent } from './pages/about/about';
import { NotFoundComponent } from './pages/not-found/not-found';
import { AuthGuard } from './core/guards/auth-guard';
import { ProductComponent } from './pages/products/products';
import { Profile } from './pages/profile/profile';
import {AddProduct } from './admin/add-product/add-product';
import {Cart } from './admin/cart/cart';
import {CategoriesManagement } from './admin/categories-management/categories-management';
import { Dashboard} from './admin/dashboard/dashboard';
import { EditCategory} from './admin/edit-category/edit-category';


import {NavAdmin} from './admin/nav-admin/nav-admin';
import { OrdersManagement} from './admin/orders-management/orders-management';
import { ProductsManagement} from './admin/products-management/products-management';
import { Reports} from './admin/reports/reports';
import { SideBar} from './admin/side-bar/side-bar';
import { TestimonialsManagement} from './admin/testimonials-management/testimonials-management';




export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home' },
  { path: 'login', component: LoginComponent, title: 'Login' },
  { path: 'register', component: RegisterComponent, title: 'Register' },
  { path: 'products', component: ProductsListComponent, title: 'Products' },
  { path: 'products/:id', component: ProductDetailComponent, title: 'Product Details' },
  { path: 'product-main', component: ProductComponent, title: 'Product Main' },
  { path: 'cart', component: CartPageComponent, title: 'Cart' },
  { path: 'checkout', canActivate: [AuthGuard], component: CheckoutPageComponent, title: 'Checkout' },
  { path: 'order', canActivate: [AuthGuard], component: Order, title: 'order-list' },
  { path: 'orders/:id', canActivate: [AuthGuard], component: OrderDetail, title: 'Order Details' },
  { path: 'contact', component: ContactPageComponent, title: 'Contact Us' },
  { path: 'faq', component: Faq, title: 'FAQ' },
  { path: 'about', component: AboutComponent, title: 'About' },
  { path: 'testimonial', component: TestimonialsListComponent, title: 'Testimonial' },
  { path: 'addTestimoinal', component: TestimonialForm, title: 'addTestimoinal' },
  { path: 'profile', component: Profile },
//admin
{path: 'AddCategory',component:AddCategory, title:'AddCategory', canActivate: [adminGuard]},
{path: 'AddProduct',component:AddProduct, title:'AddProduct', canActivate: [adminGuard]},
{path: 'Cart',component:Cart, title:'Cart', canActivate: [adminGuard]},
{path: 'CategoriesManagement',component:CategoriesManagement, title:'CategoriesManagement', canActivate: [adminGuard]},
{path: 'Dashboard',component:Dashboard, title:'Dashboard', canActivate: [adminGuard]},
{path: 'EditCategory',component:EditCategory, title:'EditCategory', canActivate: [adminGuard]},
{path: 'EditProduct',component:EditProduct, title:'EditProduct', canActivate: [adminGuard]},
{path: 'NavAdmin',component:NavAdmin, title:'NavAdmin', canActivate: [adminGuard]},
{path: 'OrdersManagement',component:OrdersManagement, title:'OrdersManagement', canActivate: [adminGuard]},
{path: 'ProductsManagement',component:ProductsManagement, title:'ProductsManagement', canActivate: [adminGuard]},
{path: 'Reports',component:Reports, title:'Reports', canActivate: [adminGuard]},
{path: 'SideBar',component:SideBar, title:'SideBar', canActivate: [adminGuard]},
{path: 'TestimonialsManagement',component:TestimonialsManagement, title:'TestimonialsManagement', canActivate: [adminGuard]},





     { path: '**', component: NotFoundComponent, title: 'Not Found' },
];
