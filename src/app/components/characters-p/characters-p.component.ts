import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UppercaseDirective } from '../../directives/uppercase.directive';
import { CharactersHComponent } from '../characters-h/characters-h.component';
import { RickServiceService } from '../../services/rick-service.service';
import { Character } from '../../models/character.model';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-characters-p',
  standalone: true,
  imports: [CommonModule, UppercaseDirective, CharactersHComponent, MatCardModule],
  templateUrl: './characters-p.component.html',
  styleUrls: ['./characters-p.component.scss']
})
export class CharactersPComponent {

  characters = signal<Character[]>([]);
  selectedCharacter = signal<Character | null>(null);

  constructor(private api: RickServiceService) {
    this.api.getCharacters().subscribe((data) => {
      this.characters.set(data.results);
    });
  }

  selectCharacter(char: any) {
    this.selectedCharacter.set(char);
  }
}
