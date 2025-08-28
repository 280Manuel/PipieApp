import { Component, signal } from '@angular/core';
import { CardComponent } from "../../components/card/card.component";
import { AsyncPipe, I18nPluralPipe, I18nSelectPipe, JsonPipe, KeyValuePipe, SlicePipe } from '@angular/common';
import { interval, map, tap } from 'rxjs';

const client1={
  name:'Manuel',
  gender:'male',
  age: 30,
  addres:'Sinaloa, Mexico'
}
const client2={
  name:'Fernanda',
  gender:'female',
  age: 29,
  addres:'Chiguagua, Mexico'
}



@Component({
  selector: 'app-uncommon-page',
  imports: [CardComponent, I18nSelectPipe, I18nPluralPipe, SlicePipe, JsonPipe, KeyValuePipe, AsyncPipe],
  templateUrl: './uncommon-page.component.html',
})
export default class UncommonPageComponent {

  constructor( ){}

  // i18nSelect
  cliente= signal(client1);

  invitationMap= {
    male:'invitarlo',
    female:'invitarla'
  };

  changeClient(){
    if(this.cliente() === client1){
      this.cliente.set(client2)
      return;
    };
    this.cliente.set(client1);
  };

  // i18n Plural

  clientsMap = signal({
    '=0': 'no tenemos clientes esperando',
    '=1': 'tenemos un cliente esperando',
    other: 'tenemos # clientes esperando'
  })

  clients = signal([
    'Maria',
    'Pedro',
    'Fernando',
    'Melissa',
    'Natalia',
    'Juan',
    'Andrea',
    'Carlos'
  ]);

  deleteClient(){
    this.clients.update(prev => prev.slice(1))
  }

  //KeyValue Pipe

  profile={
    name: 'Manuel',
    age: 29,
    address:'Sinaloa, Mexico'
  };

  // Async Pipe

  promiseValue: Promise <string> = new Promise((resolve, reject)=> {
    setTimeout(() => {resolve ('Tenemos data en la promesa.'), console.log('Promesa finalizada.')}, 3500)
  });

  myObservableTimer = interval(2000).pipe(
    map((value) => value +1),
    tap((value) => console.log('Tap', value))
  );
}
