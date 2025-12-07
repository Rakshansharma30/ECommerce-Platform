import { Controller, Get, Put, Param, Body, UseGuards, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';
import { UsersService } from '../users/users.service';
import { UpdateUserRoleDto } from './dto/update-user-role.dto';
import { ProductsService } from '../products/products.service';

@ApiTags('Admin')
@Controller('admin')
@UseGuards(JwtAuthGuard, AdminGuard)
@ApiBearerAuth()
export class AdminController {
  constructor(
    private readonly adminService: AdminService,
    private readonly usersService: UsersService,
    private readonly productsService: ProductsService,
  ) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Get dashboard statistics' })
  getDashboardStats() {
    return this.adminService.getDashboardStats();
  }

  @Get('orders')
  @ApiOperation({ summary: 'Get all orders' })
  getAllOrders() {
    return this.adminService.getAllOrders();
  }

  @Get('users')
  @ApiOperation({ summary: 'Get all users' })
  getAllUsers() {
    return this.adminService.getAllUsers();
  }

  @Put('users/:id/role')
  @ApiOperation({ summary: 'Update user role' })
  updateUserRole(@Param('id') id: string, @Body() updateUserRoleDto: UpdateUserRoleDto) {
    return this.usersService.updateRole(+id, updateUserRoleDto.role);
  }

  @Post('seed-products')
  @ApiOperation({ summary: 'Seed products database (Admin only)' })
  async seedProducts() {
    const products = require('../scripts/seed-products-data.json');
    const created = [];
    for (const product of products) {
      try {
        const createdProduct = await this.productsService.create(product);
        created.push(createdProduct);
      } catch (error) {
        // Product might already exist
        console.log(`Product ${product.name} might already exist`);
      }
    }
    return {
      message: `Successfully seeded ${created.length} products`,
      products: created.length,
    };
  }
}
