import emailjs from 'emailjs-com';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const { from_name, from_email, phone, service, message } = req.body;

  if (!from_name || !from_email || !phone || !service || !message) {
    return res.status(400).json({ error: 'Faltan datos' });
  }

  const templateParams = {
    from_name,
    from_email,
    phone,
    service,
    message,
    date: new Date().toLocaleString('es-EC')
  };

  emailjs.send(
    'service_g6eersq',
    'template_tcuw0sr',
    templateParams,
    'svoVJvVfVFs5kcSDl'
  )
  .then(() => {
    res.status(200).json({ success: true });
  })
  .catch((error) => {
    console.error('Error EmailJS:', error);
    res.status(500).json({ error: 'Error al enviar correo' });
  });
}