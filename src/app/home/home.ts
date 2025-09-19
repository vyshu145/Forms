import { CommonModule } from '@angular/common';
import { Component ,OnInit} from '@angular/core';
import { FormsModule,NgForm } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule,FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
mobile: any;
onSubmit(_form: NgForm) {
 
  alert('SUCCESS!! :-)\n\n' + JSON.stringify(this.user));
}
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }
  user={
    name:'',
    email:'',
    message:'' ,
    mobile:'' 
  }
}
