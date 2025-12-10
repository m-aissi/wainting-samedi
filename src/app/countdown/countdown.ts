import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-countdown',
  templateUrl: './countdown.component.html',
  styleUrls: ['./countdown.component.css'],
  standalone: true,
  imports: [NgIf]

})
export class CountdownComponent implements OnInit, OnDestroy {
  targetDate = new Date('2025-12-13T10:25:00');
  timeLeft: string = '';
  interval: any;

  messages = [
    "ça va être trop trop bien",
    "ahhhhhh enfin te prendre dans mes bras",
    "ouinnn je voudrais dormir si vite",
    "plus que " +  this.timeLeft.split("j")[0] + " dodo",
    "ihihihihi j'espere que tu vas me sauter dessus",
    "je t'aime jasmine!!"
  ];

  displayedMessage = '';

  ngOnInit() {
    this.updateCountdown();
    this.interval = setInterval(() => this.updateCountdown(), 1000);
  }

  ngOnDestroy() {
    clearInterval(this.interval);
  }

  updateCountdown() {
    const now = new Date().getTime();
    const distance = this.targetDate.getTime() - now;

    if (distance <= 0) {
      this.timeLeft = "C'est le moment 🎉";
      clearInterval(this.interval);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    this.timeLeft = `${days}j ${hours}h ${minutes}m ${seconds}s`;
  }

  showRandomMessage() {
    const index = Math.floor(Math.random() * this.messages.length);
    this.displayedMessage = this.messages[index];
  }
}
