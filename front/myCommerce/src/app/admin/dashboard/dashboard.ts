import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Report} from '../../core/services/report';
import { UserReport } from '../../core/models/user.model';
import { SalesReport } from '../../core/models/salesAdmin';
import { ProductReport } from '../../core/models/productAdmin';
import { NavAdmin } from "../nav-admin/nav-admin";
import { SideBar } from "../side-bar/side-bar";


@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, NavAdmin, SideBar],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard  implements OnInit {
  userReport: UserReport | null = null;
  salesReport: SalesReport | null = null;
  productReport: ProductReport | null = null;
  loading = true;
  error: string | null = null;

  constructor(private _reportS: Report) {}

  ngOnInit(): void {
    this.fetchReports();
  }

  fetchReports(): void {
    this.loading = true;
    this.error = null;

    Promise.all([
      this._reportS.getUserReport().toPromise(),
      this._reportS.getSalesReport().toPromise(),
      this._reportS.getProductReport().toPromise()
    ]).then(([userReport, salesReport, productReport]) => {
      this.userReport = userReport || null;
      this.salesReport = salesReport || null;
      this.productReport = productReport || null;
      this.loading = false;
    }).catch(error => {
      this.error = 'Failed to fetch reports';
      this.loading = false;
      console.error('Error fetching reports:', error);
    });
  }
}
