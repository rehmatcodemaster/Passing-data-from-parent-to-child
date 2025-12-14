import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { User } from './user/user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule,User],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  userName='';

  onuserChange(user:string){
    this.userName=user;
  }
  
}
