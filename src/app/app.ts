import { Component } from '@angular/core';
import { animate } from 'motion';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

  play() {
    animate(
      '.box',
      {
        x: [0, 300, 0],
        rotate: [0, 180, 360],
        scale: [1, 1.3, 1],
      },
      {
        duration: 2,
      },
    );
  }
}