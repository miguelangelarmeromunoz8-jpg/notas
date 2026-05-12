import { Component } from '@angular/core';

type Estado = 'pendiente' | 'cargando' | 'exito';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  estado: Estado = 'pendiente';
  items: string[] = [];

  get botonTexto(): string {
    return this.items.length > 0 ? 'Borrar' : 'Cargar';
  }

  get botonColor(): string {
    return this.items.length > 0 ? '#25eb3f' : '#0ebcf1';
  }

  onBotonClick(): void {
    if (this.items.length > 0) {
      this.items = [];
      this.estado = 'pendiente';
    } else {
      this.estado = 'cargando';
      setTimeout(() => {
        this.items = ['tokio goul', 'dragon ball', 'evangelion', 'one piece', 'naruto', 'bleach', 'death note', 'fullmetal alchemist', 'my hero academia', 'demon slayer', 'jujutsu kaisen', 'attack on titan', 'hunter x hunter', 'one punch man', 'steins gate', 'cowboy bebop', 'samurai champloo', 'neon genesis evangelion', 'code geass', 'clannad', 'toradora', 'your lie in april', 'erased', 're zero', 'konosuba', 'the rising of the shield hero', 'the promised neverland', 'the seven deadly sins', 'black clover', 'dr stone', 'fire force', 'mob psycho 100', 'the ancient magus bride', 'the devil is a part-timer', 'the irregular at magic high school'];
        this.estado = 'exito';
      }, 2000);
    }
  }
}