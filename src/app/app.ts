import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
//   buttonClicked(){
//     console.log("Button Clicked");
//     this.otehrFunction();
//   }

//   otehrFunction(){{
//     console.log("Other Function Called");
//   }
// }
count: number = 0;
decrement(){
 this.count--;
}

increment(){
  this.count++;
}

  reset(){
    this.count=0;
  }

}
