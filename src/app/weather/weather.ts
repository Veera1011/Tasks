import { Component } from '@angular/core';
import { Weatherservice } from '../services/weatherservice';
@Component({
  selector: 'app-weather',
  standalone: false,
  templateUrl: './weather.html',
  styleUrl: './weather.css'
})
export class Weather {

city: string='';
weather: any='';
error: string='';

constructor(private weatherservice:Weatherservice){}


getWeather(){
  if(!this.city){
    this.error="enter city";
    return;
  }
  this.weatherservice.getWeather(this.city).subscribe({
    next:(data:String)=>{
      this.weather=data;
    },
    error:(err:any)=>{
      this.error='not found'
    }
  })
}

}
