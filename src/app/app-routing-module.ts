import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Datetask } from './datetask/datetask';
import { Weather } from './weather/weather';

const routes: Routes = [
  {path:'',component:Datetask},
  {path:'weather',component:Weather}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
