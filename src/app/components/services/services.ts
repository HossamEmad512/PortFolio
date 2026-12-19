import { Component } from '@angular/core';
import { IService } from '../../inerfaces/iservice';
import { ServicesService } from '../../services/services-service';

@Component({
  imports: [],
  selector: 'app-services',
  styleUrl: './services.scss',
  templateUrl: './services.html',
})
export class Services {
  services: IService[];
  constructor(private _servicesserv: ServicesService) {
    this.services = this._servicesserv.Services;
  }
}
