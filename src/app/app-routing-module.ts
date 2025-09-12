import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Datetask } from './datetask/datetask';
import { Weather } from './weather/weather';
import { TODO } from './todo/todo';
import { ExpenseTracker } from './expense-tracker/expense-tracker';

const routes: Routes = [
  {path:'',component:Datetask},
  {path:'weather',component:Weather},
  {path:'todo',component:TODO},
  {path:'et',component:ExpenseTracker}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
