import { Component, HostListener, OnInit, AfterViewInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { DashboardService } from '../../services/dashboard.service';
import Chart from 'chart.js/auto';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
})
export class AdminDashboardComponent implements OnInit, AfterViewInit {
  isHeaderShrunk: boolean = false;
  incomeData: any[] = [];
  isBubbleChart: boolean = true;
  mostSoldItems: { menuId: string; menuName: string; quantity: number }[] = [];
  highestSoldItem: { menuId: string; menuName: string; quantity: number } | null = null;
  adminInfo: any | null = null;
  boxVisible: boolean = false;
  feedbackData: { stars: number; customerName: string }[] = []; // Feedback data type
  feedbackChart: Chart | undefined; // Chart instance

  private charts: { [key: string]: Chart } = {}; // To store Chart instances

  constructor(private router: Router, private dashboardService: DashboardService, private http: HttpClient) {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isHeaderShrunk = scrollPosition > 50;
  }

  ngOnInit(): void {
    this.fetchIncomeData();
    this.fetchOrderSummary();
    this.fetchFeedbackData();
  }

  // Navigation methods
  goToMenuPage(): void {
    this.router.navigate(['/menu-page']);
  }

  goToFeedbacks(): void {
    this.router.navigate(['/feedback-list']);
  }

  goToUsers(): void {
    this.router.navigate(['/add-menu']);
  }

  // Fetches admin information and toggles the box visibility
  fetchAdminInfo(): void {
    const apiUrl = 'http://localhost:3000/users';
    this.http.get<any[]>(apiUrl).subscribe(
      (users) => {
        const admin = users.find((user) => user.Role === 'Admin');
        if (admin) {
          this.adminInfo = admin;
          this.boxVisible = !this.boxVisible;
        } else {
          console.error('No admin user found!');
        }
      },
      (error) => {
        console.error('Error fetching admin info:', error);
      }
    );
  }

  toggleBox(): void {
    this.boxVisible = !this.boxVisible;
  }

 // Modify the chartType to hold separate values for each graph
chartTypes: { [key: string]: 'line' | 'bar' } = {
  daily: 'line',
  weekly: 'line',
  monthly: 'line',
  yearly: 'line',
};

  // Fetches income data
  fetchIncomeData(): void {
    this.dashboardService.getIncomeData().subscribe(
      (data) => {
        this.incomeData = data;
        this.renderAllIncomeGraphs();
      },
      (error) => {
        console.error('Error fetching income data:', error);
      }
    );
  }

  // Handle daily income change
  onDailyDateChange(event: any) {
    const selectedDate = event.target.value;
    console.log('Selected Date:', selectedDate);
    const filteredData = this.filterDataByDay(new Date(selectedDate));
    this.renderSingleGraph('dailyCanvas', 'Daily Income', filteredData);
  }

 // Handle weekly income change
 onWeeklyWeekChange(event: any) {
  const selectedWeek = event.target.value; // Expecting a string like "2025-W01"
  console.log('Selected Week:', selectedWeek);
  
  const year = selectedWeek.split('-')[0]; // Extract year (string)
  const weekNumber = parseInt(selectedWeek.split('-')[1].replace('W', '')); // Convert week to number

  // Now `year` is a string and `weekNumber` is a number
  const startOfWeek = this.getStartOfWeek(year, weekNumber);
  const filteredData = this.filterDataByWeek(startOfWeek);
  this.renderSingleGraph('weeklyCanvas', 'Weekly Income', filteredData);
}

getStartOfWeek(year: string, weekNumber: number): Date {
  const d = new Date(Number(year), 0, 1); // Convert year string to number
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust the start of the week
  d.setDate(diff + (weekNumber - 1) * 7);
  return d;
}

  // Handle monthly income change
  onMonthlyMonthChange(event: any) {
    const selectedMonth = event.target.value;
    console.log('Selected Month:', selectedMonth);
    const filteredData = this.filterDataByMonth(new Date(selectedMonth));
    this.renderSingleGraph('monthlyCanvas', 'Monthly Income', filteredData);
  }

  // Handle yearly income change
  onYearlyYearChange(event: any) {
    const selectedYear = event.target.value;
    console.log('Selected Year:', selectedYear);
    const filteredData = this.filterDataByYear(new Date(`${selectedYear}-01-01`));
    this.renderSingleGraph('yearlyCanvas', 'Yearly Income', filteredData);
  }

  ngAfterViewInit(): void {
    this.renderBubbleGraph(); // Render Bubble Graph by default
  }



  // Fetches order summary and calculates most sold items
  fetchOrderSummary(): void {
    this.dashboardService.getOrderSummary().subscribe(
      (orderSummary: any[]) => {
        this.mostSoldItems = this.calculateMostSoldItems(orderSummary);
        if (this.mostSoldItems.length > 0) {
          this.highestSoldItem = this.mostSoldItems[0];
        }
        this.renderBubbleGraph();
      },
      (error) => {
        console.error('Error fetching order summary:', error);
      }
    );
  }

  // Calculates the total quantity sold for each menu item
  calculateMostSoldItems(orderSummary: any[]): { menuId: string; menuName: string; quantity: number }[] {
    const itemQuantityMap: { [key: string]: { menuName: string; quantity: number } } = {};

    orderSummary.forEach((order) => {
      order.items.forEach((item: { menuId: string; menuName: string; quantity: number }) => {
        if (!itemQuantityMap[item.menuId]) {
          itemQuantityMap[item.menuId] = { menuName: item.menuName, quantity: 0 };
        }
        itemQuantityMap[item.menuId].quantity += item.quantity;
      });
    });

    return Object.entries(itemQuantityMap)
      .map(([menuId, data]) => ({ menuId, menuName: data.menuName, quantity: data.quantity }))
      .sort((a, b) => b.quantity - a.quantity);
  }

  // Renders all income graphs
  renderAllIncomeGraphs(): void {
    const selectedDate = new Date();
    this.renderSingleGraph('dailyCanvas', 'Daily Income', this.filterDataByDay(selectedDate));
    this.renderSingleGraph('weeklyCanvas', 'Weekly Income', this.filterDataByWeek(selectedDate));
    this.renderSingleGraph('monthlyCanvas', 'Monthly Income', this.filterDataByMonth(selectedDate));
    this.renderSingleGraph('yearlyCanvas', 'Yearly Income', this.filterDataByYear(selectedDate));
  }

  // Renders a single graph
  renderSingleGraph(canvasId: string, label: string, data: { label: string; income: number }[]): void {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    if (!canvas) {
      console.error(`Canvas not found for ${label}`);
      return;
    }
  
    // Set a fixed height and width
    canvas.height = 400; // Fixed height in pixels
    canvas.width = canvas.parentElement?.clientWidth || 400; // Fixed width (responsive)
    
    // Destroy the previous chart if it exists
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }
  
    const labels = data.map((d) => d.label);
    const income = data.map((d) => d.income);
  
    // Create the chart with new data
    this.charts[canvasId] = new Chart(canvas, {
      type: this.chartTypes[canvasId.replace('Canvas', '')], // Dynamically set the chart type
      data: {
        labels,
        datasets: [
          {
            label,
            data: income,
            borderColor: '#fbc2eb',
            backgroundColor: 'rgba(94, 49, 89, 0.86)',
            borderWidth: 2,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true,
          },
        },
        
        scales: {
          x: {
            title: {
              display: true,
              text: 'Date',
              color: '#fbc2eb', // Set the x-axis title color
            },
            ticks: {
              color: '#fbc2eb', // Set the x-axis labels color
            }
            
          },
          y: {
            title: {
              display: true,
              text: 'Income',
              color: '#fbc2eb', // Set the y-axis title color
            },
            ticks: {
              color: '#fbc2eb', // Set the y-axis labels color
            }
           
          }
        }
      },
  });
  }
  

  // Renders the bubble graph
  renderBubbleGraph(): void {
    const canvas = document.getElementById('bubbleCanvas') as HTMLCanvasElement;
    if (!canvas) {
      console.error('Bubble canvas element not found!');
      return;
    }

    if (this.charts['bubbleCanvas']) {
      this.charts['bubbleCanvas'].destroy();
    }

    this.charts['bubbleCanvas'] = new Chart(canvas, {
      type: 'bubble',
      data: {
        datasets: this.mostSoldItems.map((item) => ({
          label: item.menuName,
          data: [
            {
              x: Math.random() * 100,
              y: Math.random() * 100,
              r: item.quantity * 2,
            },
          ],
          backgroundColor: `rgba(${Math.floor(Math.random() * 255)}, 
                                  ${Math.floor(Math.random() * 255)}, 
                                  ${Math.floor(Math.random() * 255)}, 0.6)`,
          borderColor: 'rgba(0, 0, 0, 0.1)',
        })),
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true,
          },
        },
        scales: {
          x: { title: { display: true, text: 'X-Axis' } },
          y: { title: { display: true, text: 'Y-Axis' } },
        },
      },
    });
  }


  // Data filtering methods
  filterDataByDay(selectedDate: Date): { label: string; income: number }[] {
    const dayString = selectedDate.toISOString().split('T')[0];
    return this.incomeData.filter((data) => data.date === dayString).map((data) => ({ label: data.date, income: data.income }));
  }


filterDataByWeek(selectedDate: Date): { label: string; income: number }[] {
  const weekStart = new Date(selectedDate);
  weekStart.setDate(selectedDate.getDate() - selectedDate.getDay()); // Get Sunday of the selected week
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6); // Get Saturday of the selected week

  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const weeklyData: { label: string; income: number }[] = [];

  daysOfWeek.forEach((day, index) => {
    const currentDay = new Date(weekStart);
    currentDay.setDate(weekStart.getDate() + index);
    const dayString = currentDay.toISOString().split('T')[0];

    const dailyIncome = this.incomeData
      .filter((data) => data.date === dayString)
      .reduce((acc, data) => acc + data.income, 0);

    weeklyData.push({ label: day, income: dailyIncome });
  });

  return weeklyData;
}

  filterDataByMonth(selectedDate: Date): { label: string; income: number }[] {
    const selectedMonth = selectedDate.getMonth();
    const selectedYear = selectedDate.getFullYear();

    const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
    const labels = Array.from({ length: daysInMonth }, (_, i) => (i + 1).toString());

    return labels.map((label) => ({
      label,
      income: this.incomeData.filter((data) => {
        const date = new Date(data.date);
        return date.getMonth() === selectedMonth && date.getFullYear() === selectedYear && date.getDate() === parseInt(label);
      }).reduce((acc, curr) => acc + curr.income, 0),
    }));
  }

  filterDataByYear(selectedDate: Date): { label: string; income: number }[] {
    const selectedYear = selectedDate.getFullYear();

    const months = Array.from({ length: 12 }, (_, i) => (i + 1).toString());

    return months.map((month) => ({
      label: month,
      income: this.incomeData.filter((data) => {
        const date = new Date(data.date);
        return date.getFullYear() === selectedYear && date.getMonth() === parseInt(month) - 1;
      }).reduce((acc, curr) => acc + curr.income, 0),
    }));
  }

   /**
   * Fetches feedback data from db.json.
   */
  /**
   * Fetches feedback data from db.json.
   */
  fetchFeedbackData(): void {
    this.http.get<{ feedbacks: { stars: number; customerName: string }[] }>('assets/db.json').subscribe((data) => {
      this.feedbackData = data.feedbacks; // Assuming 'feedbacks' is the key in db.json
      this.initializeFeedbackGraph();
    });
  }

  /**
   * Initializes the feedback bar graph.
   */
  initializeFeedbackGraph(): void {
    const starCounts = [0, 0, 0, 0, 0]; // For 1 to 5 stars
    const customerDetails: string[][] = [[], [], [], [], []]; // Customers grouped by star rating
  
    // Process feedback data
    this.feedbackData.forEach((feedback) => {
      const stars = feedback.stars; // Assuming 'stars' is the key for star rating
      if (stars >= 1 && stars <= 5) {
        starCounts[stars - 1]++;
        customerDetails[stars - 1].push(feedback.customerName); // Assuming 'customerName' is the key
      }
    });
  
    // Create horizontal bar graph
    const ctx = document.getElementById('feedbackCanvas') as HTMLCanvasElement;
    if (ctx) {
      // Adjust the canvas dimensions (optional)
      ctx.height = 400; // Set the height of the canvas (adjust as needed)
  
      this.feedbackChart = new Chart(ctx, {
        type: 'bar', // Using 'bar' as the base type, Chart.js will make it horizontal
        data: {
          labels: ['1 Star', '2 Stars', '3 Stars', '4 Stars', '5 Stars'], // Labels are the star ratings
          datasets: [
            {
              label: 'Number of Feedbacks', // Label for the data
              data: starCounts, // Number of feedbacks for each star rating
              backgroundColor: ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'], // Colors for each bar
            },
          ],
        },
        options: {
          responsive: true,
          indexAxis: 'y', // This makes the chart horizontal (i.e., swaps the axes)
          plugins: {
            tooltip: {
              callbacks: {
                label: (context) => {
                  const index = context.dataIndex;
                  const customers = customerDetails[index];
                  return customers.length
                    ? `Customers: ${customers.join(', ')}`
                    : 'No Feedback';
                },
              },
            },
          },
          scales: {
            x: {
              title: {
                display: true,
                text: 'Number of Feedbacks',
                color: '#fbc2eb', // Title for the X-axis (now number of people)
              },
              ticks: {
                color: '#fbc2eb', // Set the y-axis labels color
                stepSize: 1, // Adjust the step size to 1 for a better scale
              },
            },
            y: {
              title: {
                display: true,
                text: 'Star Ratings', // Title for the Y-axis (now star ratings)
                color: '#fbc2eb',
              },
              ticks: {
                color: '#fbc2eb', // Set the y-axis labels color
              },
              reverse: true,  // Reverses the Y-axis to have 5 stars at the top and 1 star at the bottom
            },
          },
        },
      });
    } else {
      console.error('Canvas element with id "feedbackCanvas" not found.');
    }
  } 
}
