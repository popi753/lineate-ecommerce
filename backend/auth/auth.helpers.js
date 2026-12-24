import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(scrypt);

export const hashPassword = async password => {
    const salt = randomBytes(16).toString('hex');
    const derivedKey = await scryptAsync(password, salt, 64);

    return `${salt}:${derivedKey.toString('hex')}`;
};

export const verifyPassword = async (password, storedHash) => {
    const [salt, hash] = storedHash.split(':');
    if (!salt || !hash) return false;

    const derivedKey = await scryptAsync(password, salt, 64);
    const storedKey = Buffer.from(hash, 'hex');

    return storedKey.length === derivedKey.length &&
        timingSafeEqual(storedKey, derivedKey);
};