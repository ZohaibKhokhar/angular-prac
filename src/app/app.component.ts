import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { TestService } from '../services/test.service';
import { TestComponent } from './test/test.component';
import { DoctorComponent } from './doctor/doctor.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,DashboardComponent,DoctorComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  private testService: TestService=inject(TestService);
  title = 'practice';
  value2='';
  setValue(val:string)
  {
    this.value2=val;
  }
  addProduct(){
    this.testService.products.push('mobile');
  }
}
