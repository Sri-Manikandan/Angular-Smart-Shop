import { Component, signal } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products = signal<any[]>([]);
  isLoading = signal(true);

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(){
    this.productService.getProducts().subscribe({
      next: (data:any)=>{
        this.products.set(data);
        this.isLoading.set(false);
        // console.log(this.products());
      },
      error: (error)=>{
        console.error('Error fetching products:', error);
        this.isLoading.set(false);
      }
    });
  }

  goToDetails(productId: number){
    this.router.navigate([`/products/${productId}`]);
  }
}