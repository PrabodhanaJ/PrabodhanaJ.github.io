import { Component } from '@angular/core';
import { PROFILE_DATA } from '../../data/profile-data';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

  profileData = PROFILE_DATA;
  
  // TrackBy functions for optimization
  trackByEducation(index: number, item: any): number {
    return index;
  }
  
  trackByExperience(index: number, item: any): number {
    return index;
  }
  
  trackByCertification(index: number, item: any): number {
    return index;
  }

}
