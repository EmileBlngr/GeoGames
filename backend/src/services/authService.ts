export class AuthService {
  public async signIn(email: string, password: string): Promise<string> {
    if (email === 'admin@example.com' && password === 'password') {
      return 'dummy-token';
    } else {
      throw new Error('Invalid credentials');
    }
  }
}
