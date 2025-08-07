import axios from 'axios';
async function sendVerificationEmail(toEmail:string, verifyLink:string) {
  try {
    const response = await axios.post(
      'https://api.resend.com/emails',
      {
        from: 'mohamedbouhafs072@gmail.com',
        to: toEmail,
        subject: 'Vérifie ton adresse email',
        html: `<p>Clique ici pour vérifier ton compte :</p><a href="${verifyLink}">${verifyLink}</a>`
      },
      {
        headers: {
          'Authorization': 'Bearer re_7gaawSxx_8dSc1x6ttKsXQCdvz952tbQk',
          'Content-Type': 'application/json',
        },
      }
    );

    console.log('Email envoyé avec succès !', response.data);
  } catch (error) {
    console.error('Erreur en envoyant l’email :', error.response?.data);
  }
}
export default sendVerificationEmail;
// Exemple d'utilisation
