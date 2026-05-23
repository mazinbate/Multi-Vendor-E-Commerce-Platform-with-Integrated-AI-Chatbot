const nodemailer = require('nodemailer');
async function sendVerificationEmail(to, subject, text) {
    const transporter = nodemailer.createTransport({
        service: 'mazinbate23@gmail.com', 
        auth: {
            user: 'mazinbate23@gmail.com',
            pass: 'uqtu begr fqvh atmn' 
        }
    });

    const mailOptions = {
        from: 'mazinbate23@gmail.com',
        to,
        subject,
        text
    };

    await transporter.sendMail(mailOptions);
}

module.exports = { sendVerificationEmail };
