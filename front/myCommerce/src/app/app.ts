import { Component, OnInit } from '@angular/core';
import { FooterComponent } from './shared/components/footer/footer';
import { RouterModule, RouterOutlet } from "@angular/router";
import { NavbarComponent } from './shared/components/navbar/navbar';
import { AuthService } from './core/services/auth';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FooterComponent,NavbarComponent,RouterOutlet],

  templateUrl: './app.html',
  styleUrls: ['./app.css'] 
})


export class AppComponent  implements OnInit{
  constructor(private _auth:AuthService){}

  ngOnInit(){
    this._auth.ininitLogin();
}
}


