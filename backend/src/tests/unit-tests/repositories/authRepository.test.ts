import { AuthRepository } from '../../../repositories/AuthRepository';
import { IUser } from '../../../models/user/User';

jest.mock('../../../repositories/GenericRepository', () => {
  return {
    GenericRepository: class {
      findOne = jest.fn();
    },
  };
});

describe('AuthRepository', () => {
  let authRepository: AuthRepository;

  beforeEach(() => {
    authRepository = new AuthRepository();
  });

  it('findByEmail appelle findOne avec { email } et retourne un user', async () => {
    const mockUser: IUser = { _id: '123', email: 'test@mail.com', username: 'john' } as IUser;
    (authRepository as any).findOne.mockResolvedValue(mockUser);

    const result = await authRepository.findByEmail('test@mail.com');

    expect((authRepository as any).findOne).toHaveBeenCalledWith({ email: 'test@mail.com' });
    expect(result).toEqual(mockUser);
  });

  it('findByUsername appelle findOne avec { username } et retourne un user', async () => {
    const mockUser: IUser = { _id: '456', email: 'other@mail.com', username: 'doe' } as IUser;
    (authRepository as any).findOne.mockResolvedValue(mockUser);

    const result = await authRepository.findByUsername('doe');

    expect((authRepository as any).findOne).toHaveBeenCalledWith({ username: 'doe' });
    expect(result).toEqual(mockUser);
  });

  it('retourne null si aucun utilisateur trouvé', async () => {
    (authRepository as any).findOne.mockResolvedValue(null);

    const resultEmail = await authRepository.findByEmail('notfound@mail.com');
    const resultUsername = await authRepository.findByUsername('notfound');

    expect(resultEmail).toBeNull();
    expect(resultUsername).toBeNull();
  });
});
