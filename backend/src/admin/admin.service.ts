import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Repository } from 'typeorm';
import { Model } from 'mongoose';
import { User } from '../users/entities/user.entity';
import { Order } from '../orders/entities/order.entity';
import { Product } from '../products/schemas/product.schema';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    @InjectModel(Product.name)
    private productModel: Model<Product>,
  ) {}

  async getDashboardStats() {
    const [totalOrders, totalUsers, totalProducts, orders] = await Promise.all([
      this.ordersRepository.count(),
      this.usersRepository.count(),
      this.productModel.countDocuments().exec(),
      this.ordersRepository.find({
        take: 10,
        order: { createdAt: 'DESC' },
        relations: ['items'],
      }),
    ]);

    const totalRevenue = await this.ordersRepository
      .createQueryBuilder('order')
      .select('SUM(order.total)', 'total')
      .where("order.status != 'cancelled'")
      .getRawOne();

    return {
      totalOrders,
      totalUsers,
      totalProducts,
      totalRevenue: parseFloat(totalRevenue?.total || '0'),
      recentOrders: orders,
    };
  }

  async getAllOrders() {
    return this.ordersRepository.find({
      relations: ['items'],
      order: { createdAt: 'DESC' },
    });
  }

  async getAllUsers() {
    return this.usersRepository.find({
      select: ['id', 'name', 'email', 'role', 'createdAt'],
      order: { createdAt: 'DESC' },
    });
  }
}

