import mongoose from 'mongoose';
import User from '../model/userSchema.js';
import { publicUser, listUsers, findUser, updateUser } from '../service/userServices.js';

function validId(id) { return mongoose.Types.ObjectId.isValid(id) && String(new mongoose.Types.ObjectId(id)) === id; }
export async function getUsers(req, res, next) {
  try { const users = await listUsers(); res.status(200).json({ message: 'Users fetched successfully', users: users.map(publicUser) }); }
  catch (error) { next(error); }
}
export async function getUser(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid user id' });
    const user = await findUser(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(200).json({ message: 'User fetched successfully', user: publicUser(user) });
  } catch (error) { next(error); }
}
export async function patchUser(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid user id' });
    const target = await User.findById(req.params.id);
    if (!target) return res.status(404).json({ message: 'User not found' });
    const updated = await updateUser(target._id, req.user, req.body);
    res.status(200).json({ message: 'User updated successfully', user: publicUser(updated) });
  } catch (error) { next(error); }
}
export async function deleteUser(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid user id' });
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await user.deleteOne();
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) { next(error); }
}
