import { Routes } from '@angular/router';
import { TestComponent } from './test/test.component';
import { DoctorComponent } from './doctor/doctor.component';

export const routes: Routes = [
    {
        path: 'test',
        component: TestComponent
    }
    ,
    {
        path: 'doctors',
        component: DoctorComponent
    }
];
