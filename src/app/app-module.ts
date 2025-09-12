import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Datetask } from './datetask/datetask';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { Weather } from './weather/weather';
import { RouterLink } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { TODO } from './todo/todo';
import { ExpenseTracker } from './expense-tracker/expense-tracker';
import { ExpenseDirective } from './directives/expense-directive';


@NgModule({
  declarations: [
    App,
    Datetask,
    Weather,
    TODO,
    ExpenseTracker,
    ExpenseDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    MatInputModule,
    MatNativeDateModule,
    RouterLink,

  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }
