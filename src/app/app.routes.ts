import { Routes } from '@angular/router';
import { PendingLeavesComponent } from './components/pending-leaves/pending-leaves.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { CreateLeaveComponent } from './components/create-leave/create-leave.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'pending-leaves', component: PendingLeavesComponent },
  { path: 'register', component: RegisterComponent },
    { path: 'create-leave', component: CreateLeaveComponent } 


];
