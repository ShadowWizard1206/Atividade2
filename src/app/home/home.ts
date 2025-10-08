import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
templateUrl:'./home.html',
imports:[CommonModule],
  
})
export class HomeComponent {
  showBanner = true;

  toggleBanner() {
    this.showBanner = !this.showBanner;
  }
}
