import { Component, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  product = signal<any>(null);
  isLoading = signal(true);

  constructor(private route: ActivatedRoute, private productService: ProductService) {}

  ngOnInit(){
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProductById(id).subscribe({
      next: (data:any)=>{
        this.product.set(data);
        this.isLoading.set(false);
      },
      error: (error)=>{
        console.error('Error fetching product details:', error);
        this.isLoading.set(false);
      }
    });
  }
}
