import { Request, Response } from 'express';
import * as userService from '../services/userService';


export const homePage = async (req: Request, res: Response) => {
  const users = await userService.getAllUsers();
  res.render('crud', { users });
};

export const postCreateUser = async (req: Request, res: Response) => {
  console.log("Dữ liệu nhận được từ form:", req.body);
  await userService.createUser(req.body);
  res.redirect('/');
};
// Hiển thị form Edit User
export const getEditUser = async (req: Request, res: Response) => {
  const user = await userService.getUserById(Number(req.params.id));
  if (!user) return res.send('User not found');
  res.render('edit', { user });
};

// Cập nhật User
export const postEditUser = async (req: Request, res: Response) => {
  await userService.updateUser(Number(req.params.id), req.body);
  res.redirect('/');
};

// Xóa User
export const deleteUser = async (req: Request, res: Response) => {
  await userService.deleteUser(Number(req.params.id));
  res.redirect('/');
};
