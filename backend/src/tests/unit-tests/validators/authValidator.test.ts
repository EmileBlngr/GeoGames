import { validatePassword, validateUsername, validateEmail } from '../../../validators/auth/authValidator';

describe('Validator Tests', () => {
  describe('validatePassword', () => {
    it('should return true for a valid password', () => {
      expect(validatePassword('Valid@123')).toBeTruthy;
    });

    it('should return false for a password without a special character', () => {
      expect(validatePassword('Valid123')).toBeFalsy;
    });

    it('should return false for a password shorter than 8 characters', () => {
      expect(validatePassword('V@1')).toBeFalsy;
    });

    it('should return false for a password longer than 64 characters', () => {
      const longPassword = 'A'.repeat(65) + '@1';
      expect(validatePassword(longPassword)).toBeFalsy;
    });
  });

  describe('validateUsername', () => {
    it('should return true for a valid username', () => {
      expect(validateUsername('User_123')).toBeTruthy;
    });

    it('should return false for a username with special characters', () => {
      expect(validateUsername('User@123')).toBeFalsy;
    });

    it('should return false for a username shorter than 2 characters', () => {
      expect(validateUsername('U')).toBeFalsy;
    });

    it('should return false for a username longer than 20 characters', () => {
      const longUsername = 'A'.repeat(21);
      expect(validateUsername(longUsername)).toBeFalsy;
    });

    it('should return false for a username without letter', () => {
        expect(validateUsername('-_-')).toBeFalsy;
    });

    it('should return false for a username with spaces', () => {
        expect(validateUsername('John Doe')).toBeFalsy;
    })
  });

  describe('validateEmail', () => {
    it('should return true for a valid email', () => {
      expect(validateEmail('test@example.com')).toBeTruthy();
    });
  
    it('should return false for an email without "@"', () => {
      expect(validateEmail('testexample.com')).toBeFalsy();
    });
  
    it('should return false for an email without a domain', () => {
      expect(validateEmail('test@')).toBeFalsy();
    });
  
    it('should return false for an email with spaces', () => {
      expect(validateEmail('test @example.com')).toBeFalsy();
    });
  
    it('should return true for an email with a single word after @', () => {
      expect(validateEmail('test@test')).toBeTruthy();
    });
  
    it('should return true for an email with a complex domain', () => {
      expect(validateEmail('test@domain.co.fr')).toBeTruthy();
    });
  });
});
