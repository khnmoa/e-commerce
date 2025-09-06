import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService, User} from '../../core/services/user';


@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {
  profileForm!: FormGroup;
  user: any;

  constructor(private fb: FormBuilder, private authService: User) {}

  ngOnInit(): void {
   
    this.user = this.authService.getCurrentUser(); 


    this.profileForm = this.fb.group({
      fullName: [this.user?.name || ''],
      phone: [this.user?.phone || ''],
      address: [this.user?.address || '']
    });
  }

  onSave() {
    console.log(this.profileForm.value);

  }
}
