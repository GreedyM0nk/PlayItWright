import { APIRequestContext } from '@playwright/test';

export interface LoginPayload {
  userEmail: string;
  userPassword: string;
}

export interface OrderPayload {
  orders: Array<{
    country: string;
    productOrderedId: string;
  }>;
}

interface LoginResponse {
  token?: unknown;
}

interface CreateOrderResponse {
  orders?: unknown;
}

export class APIUtils {
  constructor(
    private readonly apiContext: APIRequestContext,
    private readonly loginPayload: LoginPayload,
    private readonly baseURL: string,
  ) {}

  async getToken(): Promise<string> {
    const response = await this.apiContext.post(
      new URL('/api/ecom/auth/login', this.baseURL).toString(),
      { data: this.loginPayload },
    );
    if (!response.ok()) {
      throw new Error(`Authentication API returned HTTP ${response.status()}`);
    }

    const body = await response.json() as LoginResponse;
    if (typeof body.token !== 'string' || body.token.length === 0) {
      throw new Error('Authentication API response did not contain a token');
    }
    return body.token;
  }

  async createOrder(orderPayload: OrderPayload): Promise<{ token: string; orderId: string }> {
    const token = await this.getToken();
    const response = await this.apiContext.post(
      new URL('/api/ecom/order/create-order', this.baseURL).toString(),
      {
        data: orderPayload,
        headers: {
          Authorization: token,
        },
      },
    );
    if (!response.ok()) {
      throw new Error(`Create order API returned HTTP ${response.status()}`);
    }

    const body = await response.json() as CreateOrderResponse;
    if (!Array.isArray(body.orders) || typeof body.orders[0] !== 'string') {
      throw new Error('Create order API response did not contain an order ID');
    }
    return { token, orderId: body.orders[0] };
  }
}
