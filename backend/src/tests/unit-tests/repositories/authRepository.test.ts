import { UserRepository } from "../../../repositories/UserRepository";
import { IUser } from "../../../models/user/User";

jest.mock("../../../repositories/GenericRepository", () => {
  return {
    GenericRepository: class {
      findOne = jest.fn();
    },
  };
});

describe("UserRepository", () => {
  let userRepository: UserRepository;

  beforeEach(() => {
    userRepository = new UserRepository();
  });

  it("findByEmail appelle findOne avec { email } et retourne un user", async () => {
    const mockUser: IUser = {
      _id: "123",
      email: "test@mail.com",
      username: "john",
    } as IUser;
    (userRepository as any).findOne.mockResolvedValue(mockUser);

    const result = await userRepository.findByEmail("test@mail.com");

    expect((userRepository as any).findOne).toHaveBeenCalledWith({
      email: "test@mail.com",
    });
    expect(result).toEqual(mockUser);
  });

  it("findByUsername appelle findOne avec { username } et retourne un user", async () => {
    const mockUser: IUser = {
      _id: "456",
      email: "other@mail.com",
      username: "doe",
    } as IUser;
    (userRepository as any).findOne.mockResolvedValue(mockUser);

    const result = await userRepository.findByUsername("doe");

    expect((userRepository as any).findOne).toHaveBeenCalledWith({
      username: "doe",
    });
    expect(result).toEqual(mockUser);
  });

  it("retourne null si aucun utilisateur trouvé", async () => {
    (userRepository as any).findOne.mockResolvedValue(null);

    const resultEmail = await userRepository.findByEmail("notfound@mail.com");
    const resultUsername = await userRepository.findByUsername("notfound");

    expect(resultEmail).toBeNull();
    expect(resultUsername).toBeNull();
  });
});
