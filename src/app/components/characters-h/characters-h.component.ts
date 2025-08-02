import { Component, Input } from '@angular/core';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-characters-h',
  imports: [],
  templateUrl: './characters-h.component.html',
  styleUrl: './characters-h.component.scss'
})

export class CharactersHComponent {
  @Input() character!: Character;
}
