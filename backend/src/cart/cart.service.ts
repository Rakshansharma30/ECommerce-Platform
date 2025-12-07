import { Injectable } from '@nestjs/common';

@Injectable()
export class CartService {
  // Cart is managed on the frontend using Redux
  // This service can be extended for server-side cart persistence if needed
  getCart() {
    return { message: 'Cart is managed client-side' };
  }
}

