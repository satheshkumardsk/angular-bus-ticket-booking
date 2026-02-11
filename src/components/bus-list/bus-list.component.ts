import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { Bus } from '../../models/bus.models';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-bus-list',
  templateUrl: './bus-list.component.html',
  styleUrls: ['./bus-list.component.css'],
  standalone: true,
  imports: [CommonModule, RouterLink],
})
export class BusListComponent implements OnInit {
  @Input() busList: Bus[] = [];
  constructor() {}

  ngOnInit() {}
}
