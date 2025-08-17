import { Component } from '@angular/core';
import { CONTACT_DATA } from '../../data/contact-data';

@Component({
  selector: 'app-conatacts',
  imports: [],
  templateUrl: './conatacts.html',
  styleUrl: './conatacts.css'
})
export class Conatacts {
contact = CONTACT_DATA;
  

 // Make window available to template
  window = window;
  
  // Function to handle email clicks
  sendEmail() {
    window.location.href = `mailto:${this.contact.email}`;
  }
  
  // Function to handle phone clicks
  callPhone() {
    window.location.href = `tel:${this.contact.phone.replace(/\s/g, '')}`;
  }
}
