export class AuthService {
  public async signIn(email: string, password: string): Promise<string> {
    if (email === 'e.b@gmail.com' && password === 'frfrance9  ') {
      return 'dummy-token';
    } else {
      throw new Error('Invalid credentials');
    }
  }
}
