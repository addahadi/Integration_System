import { z } from 'zod';
import catchAsync from '../utils/catchAsync.js';
import AppError from '../utils/AppError.js';

const schema = z.object({
  name: z.string().min(3, { message: 'ERR_NAME_TOO_SHORT' }),
  parent_id: z.number().nullable()
});

export const createCategory = catchAsync(async (req, res, next) => {
  const val = schema.safeParse(req.body);
  if (!val.success) {
    const fields = {};
    val.error.issues.forEach(i => fields[i.path[0]] = i.message);
    return next(new AppError('ERROR_VALIDATION_FAILED', 422, fields));
  }
  res.status(201).json({ status: 'success', messageKey: 'SUCCESS_CATEGORY_CREATED', data: { id: 1, ...val.data } });
});