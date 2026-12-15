import jwt from 'jsonwebtoken';
import {env} from '../../config/env.js';

//Access token: chhota (15 min). isme sirf user ki id aur role.
export function signAccessToken(user) {
    return jwt.sign({ sub: String(user._id), role: user.role }, env.accessSecret, {
        expiresIn: `${env.accessMinutes}m`,
    });
}