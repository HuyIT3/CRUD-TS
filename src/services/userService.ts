import User from '../models/user';


export const createUser = async (data: Partial<User>) => {
  return await User.create({
    email: data.email,
    password: data.password,
    firstName: data.firstName,
    lastName: data.lastName,
    address: data.address,
    phoneNumber: data.phoneNumber,
    gender: data.gender ? Boolean(Number(data.gender)) : null,
    image: data.image,
    roleId: data.roleId,
    positionId: data.positionId
  } as any);
};

export const getAllUsers = async () => {
  return await User.findAll();
};

export const getUserById = async (id: number) => {
  return await User.findByPk(id);
};

export const updateUser = async (id: number, data: Partial<User>) => {
  return await User.update(data, { where: { id } });
};

export const deleteUser = async (id: number) => {
  return await User.destroy({ where: { id } });
};
