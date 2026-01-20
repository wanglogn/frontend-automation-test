import { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";

// React Todo应用测试案例组件
function TodoAppCase() {
  const { isDark } = useTheme();
  
  return (
    <div className="space-y-8">
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 rounded-lg bg-blue-500 dark:bg-blue-600 flex items-center justify-center text-white mr-4">
          <i className="fa-solid fa-list-check text-2xl"></i>
        </div>
        <h2 className="text-3xl font-bold">React Todo应用测试案例</h2>
      </div>
      
      <div className="space-y-6">
        <p className="text-gray-600 dark:text-gray-300">
          这个案例展示了如何为一个基本的React Todo应用编写全面的自动化测试，包括单元测试、组件测试和端到端测试。
          我们使用Jest作为测试框架，React Testing Library进行组件测试，以及Cypress进行E2E测试。
        </p>
        
        <div className="space-y-8">
          {/* 项目结构 */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">项目结构</h3>
            <div className={`p-4 rounded-lg overflow-x-auto ${
              isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
            }`}>
              <pre><code>{`src/
├── components/
│   ├── TodoList.tsx
│   ├── TodoItem.tsx
│   └── TodoForm.tsx
├── hooks/
│   └── useTodo.ts
├── utils/
│   └── todoUtils.ts
├── tests/
│   ├── components/
│   │   ├── TodoList.test.tsx
│   │   ├── TodoItem.test.tsx
│   │   └── TodoForm.test.tsx
│   ├── hooks/
│   │   └── useTodo.test.ts
│   └── utils/
│       └── todoUtils.test.ts
└── App.tsx`}</code></pre>
            </div>
          </div>
          
          {/* 类型定义 */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">类型定义</h3>
            <div className={`p-4 rounded-lg overflow-x-auto ${
              isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
            }`}>
              <pre><code>{`// src/types/todo.ts
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export interface TodoState {
  todos: Todo[];
  filter: 'all' | 'active' | 'completed';
}

export type TodoAction =
  | { type: 'ADD_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: string }
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'SET_FILTER'; payload: 'all' | 'active' | 'completed' }
  | { type: 'CLEAR_COMPLETED' };`}</code></pre>
            </div>
          </div>
          
          {/* 工具函数 */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">工具函数与测试</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-xl font-medium">todoUtils.ts</h4>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`// src/utils/todoUtils.ts
import { Todo, TodoState, TodoAction } from '../types/todo';

// 生成唯一ID
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// 过滤 todos
export const getFilteredTodos = (
  todos: Todo[],
  filter: 'all' | 'active' | 'completed'
): Todo[] => {
  switch (filter) {
    case 'active':
      return todos.filter(todo => !todo.completed);
    case 'completed':
      return todos.filter(todo => todo.completed);
    case 'all':
    default:
      return todos;
  }
};

// Todo reducer
export const todoReducer = (state: TodoState, action: TodoAction): TodoState => {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: generateId(),
            text: action.payload,
            completed: false
          }
        ]
      };
      
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      };
      
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload)
      };
      
    case 'SET_FILTER':
      return {
        ...state,
        filter: action.payload
      };
      
    case 'CLEAR_COMPLETED':
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed)
      };
      
    default:
      return state;
  }
};`}</code></pre>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-xl font-medium">todoUtils.test.ts</h4>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`// src/tests/utils/todoUtils.test.ts
import { generateId, getFilteredTodos, todoReducer } from '../../utils/todoUtils';

// Mock Date.now for consistent IDs in tests
jest.spyOn(Date, 'now').mockImplementation(() => 1620000000000);

describe('todoUtils', () => {
  describe('generateId', () => {
    test('should generate a non-empty string', () => {
      const id = generateId();
      expect(typeof id).toBe('string');
      expect(id.length).toBeGreaterThan(0);
    });
    
    test('should generate unique IDs', () => {
      const id1 = generateId();
      const id2 = generateId();
      expect(id1).not.toBe(id2);
    });
  });
  
  describe('getFilteredTodos', () => {
    const mockTodos = [
      { id: '1', text: 'Todo 1', completed: false },
      { id: '2', text: 'Todo 2', completed: true },
      { id: '3', text: 'Todo 3', completed: false }
    ];
    
    test('should return all todos when filter is "all"', () => {
      const result = getFilteredTodos(mockTodos, 'all');
      expect(result).toEqual(mockTodos);
    });
    
    test('should return only active todos when filter is "active"', () => {
      const result = getFilteredTodos(mockTodos, 'active');
      expect(result).toEqual([
        { id: '1', text: 'Todo 1', completed: false },
        { id: '3', text: 'Todo 3', completed: false }
      ]);
    });
    
    test('should return only completed todos when filter is "completed"', () => {
      const result = getFilteredTodos(mockTodos, 'completed');
      expect(result).toEqual([{ id: '2', text: 'Todo 2', completed: true }]);
    });
  });
  
  describe('todoReducer', () => {
    const initialState = {
      todos: [],
      filter: 'all'
    };
    
    test('should handle ADD_TODO action', () => {
      const action = { type: 'ADD_TODO' as const, payload: 'New Todo' };
      const result = todoReducer(initialState, action);
      
      expect(result.todos).toHaveLength(1);
      expect(result.todos[0]).toEqual({
        id: expect.any(String),
        text: 'New Todo',
        completed: false
      });
    });
    
    test('should handle TOGGLE_TODO action', () => {
      const state = {
        todos: [{ id: '1', text: 'Test Todo', completed: false }],
        filter: 'all'
      };
      const action = { type: 'TOGGLE_TODO' as const, payload: '1' };
      const result = todoReducer(state, action);
      
      expect(result.todos[0].completed).toBe(true);
    });
    
    test('should handle DELETE_TODO action', () => {
      const state = {
        todos: [{ id: '1', text: 'Test Todo', completed: false }],
        filter: 'all'
      };
      const action = { type: 'DELETE_TODO' as const, payload: '1' };
      const result = todoReducer(state, action);
      
      expect(result.todos).toHaveLength(0);
    });
  });
});`}</code></pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 电商购物车测试案例组件
function ShoppingCartCase() {
  const { isDark } = useTheme();
  
  return (
    <div className="space-y-8">
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 rounded-lg bg-green-500 dark:bg-green-600 flex items-center justify-center text-white mr-4">
          <i className="fa-solid fa-shopping-cart text-2xl"></i>
        </div>
        <h2 className="text-3xl font-bold">电商购物车与结算流程测试</h2>
      </div>
      
      <div className="space-y-6">
        <p className="text-gray-600 dark:text-gray-300">
          这个案例展示了如何为电商网站的购物车和结算流程编写全面的自动化测试。我们将测试商品添加、数量更新、
          优惠券应用、地址选择以及支付流程等核心功能。
        </p>
        
        <div className="space-y-8">
          {/* 类型定义 */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">类型定义</h3>
            <div className={`p-4 rounded-lg overflow-x-auto ${
              isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
            }`}>
              <pre><code>{`// src/types/cart.ts
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Coupon {
  code: string;
  discount: number; // 折扣百分比
  minOrderValue: number;
  expiresAt: Date;
}

export interface CartState {
  items: CartItem[];
  coupon: Coupon | null;
  shippingAddress: Address | null;
  paymentMethod: 'creditCard' | 'paypal' | 'applePay' | null;
}

export interface Address {
  id: string;
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
}

export interface OrderSummary {
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
}`}</code></pre>
            </div>
          </div>
          
          {/* 工具函数 */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">购物车工具函数与测试</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-xl font-medium">cartUtils.ts</h4>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`// src/utils/cartUtils.ts
import { CartItem, Product, Coupon, OrderSummary } from '../types/cart';

// 添加商品到购物车
export const addToCart = (items: CartItem[], product: Product, quantity: number = 1): CartItem[] => {
  if (quantity <= 0) {
    throw new Error('Quantity must be greater than 0');
  }
  
  const existingItem = items.find(item => item.product.id === product.id);
  
  if (existingItem) {
    // 如果商品已存在，增加数量
    return items.map(item =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item
    );
  } else {
    // 如果商品不存在，添加新商品
    return [...items, { product, quantity }];
  }
};

// 从购物车移除商品
export const removeFromCart = (items: CartItem[], productId: string): CartItem[] => {
  return items.filter(item => item.product.id !== productId);
};

// 更新购物车中商品数量
export const updateQuantity = (items: CartItem[], productId: string, quantity: number): CartItem[] => {
  if (quantity <= 0) {
    return removeFromCart(items, productId);
  }
  
  return items.map(item =>
    item.product.id === productId
      ? { ...item, quantity }
      : item
  );
};

// 计算购物车商品总数
export const getTotalItems = (items: CartItem[]): number => {
  return items.reduce((total, item) => total + item.quantity, 0);
};

// 计算购物车金额汇总
export const calculateOrderSummary = (
  items: CartItem[],
  coupon: Coupon | null,
  shippingCost: number = 5.99,
  taxRate: number = 0.08
): OrderSummary => {
  const subtotal = items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  const tax = subtotal * taxRate;
  
  let discount = 0;
  if (coupon && isCouponValid(coupon, subtotal)) {
    discount = subtotal * (coupon.discount / 100);
  }
  
  const total = subtotal + tax + shippingCost - discount;
  
  return {
    subtotal: Math.round(subtotal * 100) / 100,
    tax: Math.round(tax * 100) / 100,
    shipping: shippingCost,
    discount: Math.round(discount * 100) / 100,
    total: Math.round(total * 100) / 100
  };
};

// 验证优惠券是否有效
export const isCouponValid = (coupon: Coupon, orderValue: number): boolean => {
  const now = new Date();
  return (
    now < coupon.expiresAt &&
    orderValue >= coupon.minOrderValue
  );
};`}</code></pre>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-xl font-medium">cartUtils.test.ts</h4>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`// src/tests/utils/cartUtils.test.ts
import { 
  addToCart, 
  removeFromCart, 
  updateQuantity, 
  getTotalItems, 
  calculateOrderSummary, 
  isCouponValid 
} from '../../utils/cartUtils';

// 模拟数据
const mockProduct1 = {
  id: '1',
  name: 'Product 1',
  price: 10.99,
  description: 'Test product 1',
  image: 'product1.jpg',
  category: 'electronics'
};

const mockProduct2 = {
  id: '2',
  name: 'Product 2',
  price: 19.99,
  description: 'Test product 2',
  image: 'product2.jpg',
  category: 'clothing'
};

const mockCoupon = {
  code: 'DISCOUNT10',
  discount: 10,
  minOrderValue: 50,
  expiresAt: new Date(Date.now() + 86400000) // 24小时后过期
};

const expiredCoupon = {
  code: 'EXPIRED5',
  discount: 5,
  minOrderValue: 30,
  expiresAt: new Date(Date.now() - 86400000) // 已过期
};

describe('cartUtils', () => {
  describe('addToCart', () => {
    test('should add a new product to empty cart', () => {
      const cartItems = [];
      const result = addToCart(cartItems, mockProduct1);
      
      expect(result).toHaveLength(1);
      expect(result[0].product).toEqual(mockProduct1);
      expect(result[0].quantity).toBe(1);
    });
    
    test('should add multiple quantity of a product', () => {
      const cartItems = [];
      const result = addToCart(cartItems, mockProduct1, 3);
      
      expect(result).toHaveLength(1);
      expect(result[0].quantity).toBe(3);
    });
    
    test('should increase quantity when adding existing product', () => {
      const cartItems = [{ product: mockProduct1, quantity: 2 }];
      const result = addToCart(cartItems, mockProduct1, 1);
      
      expect(result).toHaveLength(1);
      expect(result[0].quantity).toBe(3);
    });
    
    test('should throw error when adding with non-positive quantity', () => {
      const cartItems = [];
      
      expect(() => addToCart(cartItems, mockProduct1, 0)).toThrow('Quantity must be greater than 0');
      expect(() => addToCart(cartItems, mockProduct1, -1)).toThrow('Quantity must be greater than 0');
    });
  });
  
  describe('removeFromCart', () => {
    test('should remove product from cart', () => {
      const cartItems = [
        { product: mockProduct1, quantity: 1 },
        { product: mockProduct2, quantity: 2 }
      ];
      const result = removeFromCart(cartItems, '1');
      
      expect(result).toHaveLength(1);
      expect(result[0].product).toEqual(mockProduct2);
    });
    
    test('should return same cart when product not found', () => {
      const cartItems = [{ product: mockProduct1, quantity: 1 }];
      const result = removeFromCart(cartItems, '999');
      
      expect(result).toEqual(cartItems);
    });
  });
  
  describe('updateQuantity', () => {
    test('should update quantity of existing product', () => {
      const cartItems = [{ product: mockProduct1, quantity: 1 }];
      const result = updateQuantity(cartItems, '1', 5);
      
      expect(result[0].quantity).toBe(5);
    });
    
    test('should remove product when quantity is 0', () => {
      const cartItems = [
        { product: mockProduct1, quantity: 1 },
        { product: mockProduct2, quantity: 2 }
      ];
      const result = updateQuantity(cartItems, '1', 0);
      
      expect(result).toHaveLength(1);
      expect(result[0].product).toEqual(mockProduct2);
    });
    
    test('should remove product when quantity is negative', () => {
      const cartItems = [
        { product: mockProduct1, quantity: 1 },
        { product: mockProduct2, quantity: 2 }
      ];
      const result = updateQuantity(cartItems, '1', -1);
      
      expect(result).toHaveLength(1);
      expect(result[0].product).toEqual(mockProduct2);
    });
  });
  
  describe('getTotalItems', () => {
    test('should return total number of items in cart', () => {
      const cartItems = [
        { product: mockProduct1, quantity: 2 },
        { product: mockProduct2, quantity: 3 }
      ];
      const result = getTotalItems(cartItems);
      
      expect(result).toBe(5);
    });
    
    test('should return 0 for empty cart', () => {
      const cartItems = [];
      const result = getTotalItems(cartItems);
      
      expect(result).toBe(0);
    });
  });
  
  describe('calculateOrderSummary', () => {
    test('should calculate order summary correctly', () => {
      const cartItems = [
        { product: mockProduct1, quantity: 2 }, // $10.99 * 2 = $21.98
        { product: mockProduct2, quantity: 3 }  // $19.99 * 3 = $59.97
      ]; // Subtotal: $81.95
      
      const result = calculateOrderSummary(cartItems, null);
      
      expect(result.subtotal).toBe(81.95);
      expect(result.tax).toBeCloseTo(6.56); // 8% of $81.95
      expect(result.shipping).toBe(5.99);
      expect(result.discount).toBe(0);
      expect(result.total).toBeCloseTo(94.50); // 81.95 + 6.56 + 5.99
    });
    
    test('should apply valid coupon discount', () => {
      const cartItems = [
        { product: mockProduct2, quantity: 5 }  // $19.99 * 5 = $99.95 (超过最小订单额)
      ];
      
      const result = calculateOrderSummary(cartItems, mockCoupon);
      
      expect(result.subtotal).toBe(99.95);
      expect(result.discount).toBeCloseTo(10.00); // 10% of $99.95
      expect(result.total).toBeCloseTo(103.94); // 99.95 + 8.00 (tax) + 5.99 (shipping) - 10.00 (discount)
    });
    
    test('should not apply invalid coupon', () => {
      const cartItems = [
        { product: mockProduct1, quantity: 2 } // $10.99 * 2 = $21.98 (低于最小订单额)
      ];
      
      const result = calculateOrderSummary(cartItems, mockCoupon);
      
      expect(result.discount).toBe(0);
    });
    
    test('should not apply expired coupon', () => {
      const cartItems = [
        { product: mockProduct2, quantity: 5 }  // $99.95
      ];
      
      const result = calculateOrderSummary(cartItems, expiredCoupon);
      
      expect(result.discount).toBe(0);
    });
  });
  
  describe('isCouponValid', () => {
    test('should return true for valid coupon', () => {
      const result = isCouponValid(mockCoupon, 100);
      expect(result).toBe(true);
    });
    
    test('should return false for expired coupon', () => {
      const result = isCouponValid(expiredCoupon, 100);
      expect(result).toBe(false);
    });
    
    test('should return false when order value is below minimum', () => {
      const result = isCouponValid(mockCoupon, 40); // 低于最小订单额50
      expect(result).toBe(false);
    });
  });
});`}</code></pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 用户认证测试案例组件
function AuthFlowCase() {
  const { isDark } = useTheme();
  
  return (
    <div className="space-y-8">
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 rounded-lg bg-purple-500 dark:bg-purple-600 flex items-center justify-center text-white mr-4">
          <i className="fa-solid fa-user-shield text-2xl"></i>
        </div>
        <h2 className="text-3xl font-bold">用户认证与授权流程测试</h2>
      </div>
      
      <div className="space-y-6">
        <p className="text-gray-600 dark:text-gray-300">
          这个案例展示了如何为用户认证和授权流程编写全面的自动化测试，包括用户注册、登录、密码重置和权限验证等功能。
          我们将使用Jest和React Testing Library进行单元测试和集成测试，并使用Cypress进行端到端测试。
        </p>
        
        <div className="space-y-8">
          {/* 类型定义 */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">类型定义</h3>
            <div className={`p-4 rounded-lg overflow-x-auto ${
              isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
            }`}>
              <pre><code>{`// src/types/auth.ts
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export type AuthAction =
  | { type: 'LOGIN_REQUEST' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'REGISTER_REQUEST' }
  | { type: 'REGISTER_SUCCESS'; payload: User }
  | { type: 'REGISTER_FAILURE'; payload: string }
  | { type: 'RESET_ERROR' };

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ResetPasswordData {
  email: string;
}

export interface NewPasswordData {
  token: string;
  password: string;
  confirmPassword: string;
}`}</code></pre>
            </div>
          </div>
          
          {/* 工具函数 */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">认证工具函数与测试</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-xl font-medium">authUtils.ts</h4>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`// src/utils/authUtils.ts
import { z } from 'zod';

// 验证电子邮件格式
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// 验证密码强度
export const isValidPassword = (password: string): boolean => {
  // 至少8个字符，包含至少一个字母和一个数字
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
  return passwordRegex.test(password);
};

// 验证确认密码是否匹配
export const doPasswordsMatch = (password: string, confirmPassword: string): boolean => {
  return password === confirmPassword;
};

// 生成认证令牌（模拟）
export const generateAuthToken = (userId: string): string => {
  // 在实际应用中，这应该是一个安全的令牌生成过程
  return \`mock-token-\${userId}-\${Date.now()}\`;
};

// 从令牌中提取用户ID（模拟）
export const getUserIdFromToken = (token: string): string | null => {
  // 在实际应用中，这应该是一个安全的令牌验证和解码过程
  const parts = token.split('-');
  return parts.length >= 3 ? parts[2] : null;
};`}</code></pre>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-xl font-medium">authUtils.test.ts</h4>
                <div className={`p-4 rounded-lg overflow-x-auto ${
                  isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-800'
                }`}>
                  <pre><code>{`// src/tests/utils/authUtils.test.ts
import { 
  isValidEmail, 
  isValidPassword, 
  doPasswordsMatch, 
  generateAuthToken, 
  getUserIdFromToken 
} from '../../utils/authUtils';

// Mock Date.now
jest.spyOn(Date, 'now').mockImplementation(() => 1620000000000);

describe('authUtils', () => {
  describe('isValidEmail', () => {
    test('should return true for valid email', () => {
      expect(isValidEmail('test@example.com')).toBe(true);
      expect(isValidEmail('user.name+tag@domain.co.uk')).toBe(true);
    });
    
    test('should return false for invalid email', () => {
      expect(isValidEmail('invalid-email')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
      expect(isValidEmail('test@')).toBe(false);
      expect(isValidEmail('')).toBe(false);
    });
  });
  
  describe('isValidPassword', () => {
    test('should return true for valid password', () => {
      expect(isValidPassword('password1')).toBe(true);
      expect(isValidPassword('Test1234')).toBe(true);
    });
    
    test('should return false for invalid password', () => {
      expect(isValidPassword('password')).toBe(false); // 没有数字
      expect(isValidPassword('12345678')).toBe(false); // 没有字母
      expect(isValidPassword('pass1')).toBe(false); // 少于8个字符
      expect(isValidPassword('')).toBe(false); // 空密码
    });
  });
  
  describe('doPasswordsMatch', () => {
    test('should return true when passwords match', () => {
      expect(doPasswordsMatch('password123', 'password123')).toBe(true);
    });
    
    test('should return false when passwords do not match', () => {
      expect(doPasswordsMatch('password123', 'different123')).toBe(false);
      expect(doPasswordsMatch('password123', '')).toBe(false);
    });
  });
  
  describe('generateAuthToken and getUserIdFromToken', () => {
    test('should generate token and extract user ID correctly', () => {
      const userId = '123';
      const token = generateAuthToken(userId);
      
      expect(token).toContain(userId);
      expect(getUserIdFromToken(token)).toBe(userId);
    });
    
    test('should return null for invalid token', () => {
      expect(getUserIdFromToken('invalid-token')).toBe(null);
      expect(getUserIdFromToken('')).toBe(null);
    });
  });
});`}</code></pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CaseStudies() {
  const { isDark } = useTheme();
  const [activeCase, setActiveCase] = useState("todo-app");
  
  // 案例研究列表
  const caseStudies = [
    {
      id: "todo-app",
      title: "React Todo应用测试案例",
      description: "一个完整的React Todo应用测试实现，包含单元测试、组件测试和E2E测试",
      icon: "fa-list-check",
      color: "blue"
    },
    {
      id: "shopping-cart",
      title: "电商购物车与结算流程测试",
      description: "电商网站购物车功能的完整测试方案，包括添加商品、更新数量、应用优惠券等功能测试",
      icon: "fa-shopping-cart",
      color: "green"
    },
    {
      id: "auth-flow",
      title: "用户认证与授权流程测试",
      description: "用户登录、注册、密码重置和权限验证的完整测试实现",
      icon: "fa-user-shield",
      color: "purple"
    }
  ];
  
  // 获取颜色类名
  const getColorClass = (color: string) => {
    const colorMap = {
      blue: "bg-blue-500 dark:bg-blue-600",
      green: "bg-green-500 dark:bg-green-600",
      purple: "bg-purple-500 dark:bg-purple-600"
    };
    
    return colorMap[color as keyof typeof colorMap] || "bg-blue-500 dark:bg-blue-600";
  };
  
  return (
    <div className="space-y-12">
      {/* 页面标题 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold">前端自动化测试真实案例</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          通过实际项目案例学习如何应用前端自动化测试技术，包含完整的可运行代码
        </p>
      </motion.div>
      
      {/* 案例选择器 */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {caseStudies.map((caseStudy) => (
          <motion.button
            key={caseStudy.id}
            onClick={() => setActiveCase(caseStudy.id)}
            className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center ${
              activeCase === caseStudy.id
                ? 'bg-blue-600 text-white shadow-lg'
                : isDark
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <i className={`fa-solid ${caseStudy.icon} mr-2`}></i>
            {caseStudy.title}
          </motion.button>
        ))}
      </div>
      
      {/* 案例详情 */}
      <div className={`p-6 rounded-xl ${
        isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'
      } shadow-lg`}>
        {activeCase === "todo-app" && (
          <TodoAppCase />
        )}
        
        {activeCase === "shopping-cart" && (
          <ShoppingCartCase />
        )}
        
        {activeCase === "auth-flow" && (
          <AuthFlowCase />
        )}
      </div>
    </div>
  );
}