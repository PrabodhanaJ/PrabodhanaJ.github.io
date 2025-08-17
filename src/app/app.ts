import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Conatacts } from './components/conatacts/conatacts';
import { Projects } from './components/projects/projects';

@Component({
  selector: 'app-root',
  imports: [ Navbar, Hero, About, Conatacts, Projects],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'prabodhana-dev';
}
