import { Component, signal } from '@angular/core';
import { ToggleCasePipe } from '../../pipes/toggle-case.pipe';
import { heroes } from '../../data/heroes.data';
import { CanFlyPipe } from "../../pipes/canFly.pipe";
import { HeroColorPipe } from '../../pipes/color.pipe';
import { ColorMap } from '../../interfaces/hero.interface';
import { HeroTextColorPipe } from "../../pipes/hero-text-color.pipe";
import { TitleCasePipe } from '@angular/common';
import { HeroCreatorPipe } from '../../pipes/hero-creator.pipe';

@Component({
  selector: 'app-custom-page',
  imports: [ToggleCasePipe,
    CanFlyPipe,
    HeroColorPipe,
    HeroTextColorPipe,
    TitleCasePipe,
    HeroCreatorPipe,
  ],
  templateUrl: './custom-page.component.html',
})
export default class CustomPageComponent {

  name = signal ('Manuel Sanchez')

  upperCase= signal(true);

  // FUNCIONA PERO SOLO PUEDE HACER TO LOWER CASE
  // toUpperCaseBtn(){
  //   return this.upperCase.set(false)
  // };

  heroes = signal(heroes)

}
