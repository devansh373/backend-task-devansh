
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserService } from './user.service';
import { User } from './user.entity';
import { NotFoundException } from '@nestjs/common';

describe('UserService', () => {
  let service: UserService;
  let repo: Repository<User>;

  const mockUser = { id: 1, name: 'Devansh', email: 'dev@test.com' } as User;

  const mockRepo = {
    find: jest.fn().mockResolvedValue([mockUser]),
    findOneBy: jest.fn().mockResolvedValue(mockUser),
    create: jest.fn().mockReturnValue(mockUser),
    save: jest.fn().mockResolvedValue(mockUser),
    update: jest.fn().mockResolvedValue({ affected: 1 }),
    delete: jest.fn().mockResolvedValue({ affected: 1 }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        { provide: getRepositoryToken(User), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
    repo = module.get<Repository<User>>(getRepositoryToken(User));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all users', async () => {
    const users = await service.findAll();
    expect(users).toEqual([mockUser]);
    expect(repo.find).toHaveBeenCalled();
  });

  it('should return a single user', async () => {
    const user = await service.findOne(1);
    expect(user).toEqual(mockUser);
    expect(repo.findOneBy).toHaveBeenCalledWith({ id: 1 });
  });

  it('should create a new user', async () => {
    const newUser = await service.create({
      name: 'Devansh',
      email: 'dev@test.com',
    });
    expect(newUser).toEqual(mockUser);
    expect(repo.create).toHaveBeenCalled();
    expect(repo.save).toHaveBeenCalled();
  });

  it('should update a user', async () => {
    jest.spyOn(service, 'findOne').mockResolvedValue(mockUser); 
    const updatedUser = await service.update(1, { name: 'Updated' });
    expect(updatedUser).toEqual(mockUser);
    expect(repo.update).toHaveBeenCalledWith(1, { name: 'Updated' });
  });

  it('should remove a user', async () => {
    await service.remove(1);
    expect(repo.delete).toHaveBeenCalledWith(1);
  });
  it('should throw NotFoundException if user not found', async () => {
  jest.spyOn(repo, 'findOneBy').mockResolvedValue(null);

  await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
});
});
