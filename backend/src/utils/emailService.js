const nodemailer = require('nodemailer');

exports.enviarNotificacion = async (destinatario, asunto, mensaje) => {
    try {
        let transporter;

        if (destinatario.includes('admin@intercop.com')) {
            const testAccount = await nodemailer.createTestAccount();
            transporter = nodemailer.createTransport({
                host: "smtp.ethereal.email",
                port: 587,
                secure: false,
                auth: { user: testAccount.user, pass: testAccount.pass },
            });
            const info = await transporter.sendMail({
                from: '"Sistema INTERCOP" <no-reply@intercop.com>',
                to: destinatario,
                subject: asunto,
                html: mensaje
            });
            // FORZAMOS LA SALIDA EN LA TERMINAL
            const url = nodemailer.getTestMessageUrl(info);
            process.stdout.write(`\n--- [ADMIN] CORREO GENERADO: ${url} ---\n`);
            return;
        } 

        transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 465,
            secure: true,
            auth: {
                user: 'williamyoc791@gmail.com',
                pass: 'kxuhiyuxholzoveq' 
            }
        });

        await transporter.sendMail({
            from: '"INTERCOP" <williamyoc791@gmail.com>',
            to: destinatario,
            subject: asunto,
            html: mensaje
        });
        process.stdout.write(`\n✅ CORREO ENVIADO A PERSONAL: ${destinatario}\n`);

    } catch (error) {
        process.stdout.write(`\n❌ ERROR EN CORREO: ${error.message}\n`);
    }
};