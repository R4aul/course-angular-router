import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from "@angular/router";
import { switchMap } from "rxjs";
import { ProductsService } from "../../../services/products.service";
import { Product } from 'src/app/models/product.model';
import { Location } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit{
  
  productId : string | null = null;
  product : Product | null  = null; 

  constructor(
    private activatedRouter : ActivatedRoute,
    private productsService : ProductsService,
    private location : Location,
  ){}

  ngOnInit(): void {
    this.activatedRouter.paramMap.pipe(
      switchMap((params) => {
        this.productId = params.get('id');
        if (this.productId) {
          return this.productsService.getOne(this.productId)   
        }
        return [null];
      })
    ).subscribe(data=>{
      this.product = data;
    });    
  }

  goToBack(){
    this.location.back();    
  }
}
