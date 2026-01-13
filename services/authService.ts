interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    phone: string;
  };
}

interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
}

class AuthService {
  private delay = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  async login(email: string, password: string): Promise<LoginResponse> {
    await this.delay(1500); // Simulate network delay

    // Mock validation
    if (email === 'kelvinlinnaeus@gmail.com' && password.length > 6) {
      return {
        token: 'mock_jwt_token_12345',
        user: {
          id: '1',
          email: 'kelvinmhacwilson@gmail.com',
          name: 'Kelvin Mhacwilson',
          phone: '0545751547',
        },
      };
    }

    throw new Error('Invalid email or password');
  }

  async register(data: RegisterData): Promise<LoginResponse> {
    await this.delay(2000); // Simulate network delay

    // Mock registration success
    return {
      token: 'mock_jwt_token_12345',
      user: {
        id: Math.random().toString(36).substr(2, 9),
        email: data.email,
        name: data.name,
        phone: data.phone,
      },
    };
  }

  async forgotPassword(email: string): Promise<void> {
    await this.delay(1000);
    // Mock success
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    await this.delay(1000);
    // Mock success
  }

  async verifyOtp(email: string, otp: string): Promise<LoginResponse> {
    await this.delay(1500);

    // Mock OTP verification - accept any 6-digit code
    if (otp.length === 6) {
      return {
        token: 'mock_jwt_token_verified',
        user: {
          id: Math.random().toString(36).substr(2, 9),
          email,
          name: 'Verified User',
          phone: '+1234567890',
        },
      };
    }

    throw new Error('Invalid verification code');
  }

  async resendOtp(email: string): Promise<void> {
    await this.delay(1000);
    // Mock success
  }
}

export const authService = new AuthService();
