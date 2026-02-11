import { Component, OnInit } from '@angular/core';
import { BusListComponent } from '../bus-list/bus-list.component';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Bus } from '../../models/bus.models';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css'],
  imports: [BusListComponent, CommonModule, ReactiveFormsModule],
  standalone: true,
})
export class SearchComponent implements OnInit {
  busList: Bus[] = [];
  searchForm: FormGroup;
  constructor(private fb: FormBuilder, private apiService: ApiService) {
    this.searchForm = this.fb.group({
      from: ['', [Validators.required]],
      to: ['', [Validators.required]],
      travelDate: [''],
    });
  }

  ngOnInit() {}

  onSearch() {
    this.apiService.searchBuses().subscribe((res: Bus[]) => {
      this.busList = res;
    });
  }
}
