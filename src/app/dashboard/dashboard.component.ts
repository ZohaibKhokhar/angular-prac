import { Component, EventEmitter, inject, output } from '@angular/core';
import { Input } from '@angular/core';
import { Output } from '@angular/core';
import { TestService } from '../../services/test.service';
import { OnInit } from '@angular/core';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
@Input() value: string='';
@Output() valueChange =new EventEmitter<string>();
private testService: TestService=inject(TestService);
products:string[]=[];

ngOnInit()
{
  this.products=this.testService.products;
}
changeValue()
{
  if(this.value==='khokhar is great')
  {
    this.value='khokhar is great';
  this.valueChange.emit(this.value)
  }
  else
    {
      this.value='beta testing my logic';
      this.valueChange.emit(this.value)
    }
  
}
}
