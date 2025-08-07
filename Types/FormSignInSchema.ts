import z from 'zod';
export const Schema = z.object({
    Email:z.email('Email invalide').min(1,'Email est requis'),
    Password:z.string('Password est requis').min(1,'Password est requis'),
});
