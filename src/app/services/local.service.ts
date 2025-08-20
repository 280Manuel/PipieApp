import { Injectable, signal } from '@angular/core';

export  type AvailableLocal ='es'|'fr'|'en';


@Injectable({
  providedIn: 'root'
})
export class LocalService {

  private currentLocal = signal <AvailableLocal> ('es')

  constructor(){
    this.currentLocal.set(
      (localStorage.getItem('locale')as AvailableLocal) ?? 'es'
    );
  };


  get getLocal() {
    return this.currentLocal();
  }

  changeLocale(locale: AvailableLocal){
    localStorage.setItem('locale', locale);
    this.currentLocal.set(locale);
    window.location.reload();
  }
}
