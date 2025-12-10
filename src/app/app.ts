import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CountdownComponent } from './countdown/countdown';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CountdownComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('wainting-samedi');
}
