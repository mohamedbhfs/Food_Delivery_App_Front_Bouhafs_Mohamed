import z from 'zod';
export const Schema = z.object({
    Nom_complet:z.string('Nom est requis').min(1,'Nom est requis'),
    Email:z.email('Email invalide'),
    Password:z.string('Mote passe est requis').min(8,'Mote passe Doit contenir au moins 8 caracteres'),
});
