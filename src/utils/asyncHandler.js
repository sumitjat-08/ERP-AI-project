//Har controller me try/catch likhne ki jagah ek baar yahan wrap karo

export const asyncHandler = (fn) => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

