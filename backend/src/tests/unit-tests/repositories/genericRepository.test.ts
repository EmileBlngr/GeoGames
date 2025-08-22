import { GenericRepository } from '../../../repositories/GenericRepository';

describe('GenericRepository', () => {
  let MockModel: any;
  let repo: GenericRepository<any>;

  beforeEach(() => {
    MockModel = jest.fn().mockImplementation((data) => {
      return {
        ...data,
        save: jest.fn().mockResolvedValue({ ...data, _id: '123' }),
      };
    });

    repo = new GenericRepository(MockModel);
  });

  it('create doit instancier un nouveau document et appeler save', async () => {
    const data = { username: 'test' };

    const result = await repo.create(data);

    expect(MockModel).toHaveBeenCalledWith(data);
    expect(result).toMatchObject({ username: 'test', _id: '123' });
  });
});
