import nodemailer from 'nodemailer'

//create a transport
export const sendNotificationEmail = async (email: string, first_name: string, subject: string, message: string) => {
    try {
        //transport 
        const transporter = nodemailer.createTransport({
            //
            service: "gmail",
            host: 'smtp.gmail.com',
            secure: true,
            auth: {
                user: process.env.EMAIL_SENDER,
                pass: process.env.EMAIL_PASSWORD
            }
        })

        //define message
        //sender, recipient, subject and message
        const mailOptions = {
            from: process.env.EMAIL_SENDER,
            to: email,
            subject: subject,
            text: `${message}\n`,
            html: `
            <html>
        <head>
          <style>
            .email-container {
              font-family: Arial, sans-serif;
              background-color: #f9f9f9;
              padding: 20px;
              border-radius: 5px;
            }            
          </style>
        </head>
        <body>
          <div class="email-container">    
            <h2>${subject}</h2>
             <p>Hello, <strong>${first_name}</strong>, ${message}</p>
            <p>Enjoy Our Services!</p>            
          </div>
        </body>
        </html>
            `

        }


        //send email
        const mailResponse = await transporter.sendMail(mailOptions)

        if (mailResponse.accepted.length > 0) {
            return "Notification email sent succesffully"
        } else if (mailResponse.rejected.length > 0) {
            return "Notification email not sent, please try again"
        } else {
            return "Email server error"
        }

    } catch (error) {
        console.error(error)
        return "Email server error"
    }
}