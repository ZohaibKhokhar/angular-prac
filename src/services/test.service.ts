import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TestService {
  public products:string[]=['book','laptop']
  constructor() { }
  
}
