import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component, effect, inject, LOCALE_ID, signal, } from '@angular/core';
import { AvailableLocal, LocalService } from '../../services/local.service';

@Component({
  selector: 'app-basic-page',
  imports: [
    LowerCasePipe,
    UpperCasePipe,
    TitleCasePipe,
    DatePipe
  ],
  templateUrl: './basic-page.component.html',
})
export default class BasicPageComponent {
  localService = inject(LocalService);
  currentLocal = signal (inject(LOCALE_ID))
  nameLower = signal('manuel');
  nameUper = signal('MANUEL');
  fullName = signal('ManUeL SanCHeZ');

  customDate = signal (new Date());

  tickingDateEfect= effect((onCleanup)=> {
    const interval = setInterval(() =>{
      this.customDate.set(new Date())
    },1000);
    onCleanup(()=>{
      clearInterval(interval);
    });
  });

  changeLocale(locale: AvailableLocal){
    console.log({locale})
    this.localService.changeLocale(locale)
  }

}
