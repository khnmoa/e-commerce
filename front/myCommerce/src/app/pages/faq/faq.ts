import { Component } from '@angular/core';


import { HttpClient } from '@angular/common/http';

import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';

import { catchError } from 'rxjs';
import { IFaq } from '../../core/models/faq.model';
import { FaqService } from '../../core/services/faq';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-faq',
  imports: [CommonModule],
  templateUrl: './faq.html',
  styleUrl: './faq.css'
})

export class Faq {
   constructor(private _faqS: FaqService, private router: Router) { }
  faqs: IFaq[] = []
  isEditing = false;
  currentEditId: string | null = null;

  ngOnInit(): void {
    this.loadFaq();
  }

  loadFaq(){
    this._faqS.getAllFaq().subscribe({
      next: res =>{
        this.faqs = res.data;
        console.log('faq list: ' ,res);
      },
      error: err =>{
        console.log(err);
      }
    })
  }
}
