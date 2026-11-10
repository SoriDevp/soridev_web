<?php

declare(strict_types=1);

namespace SoriDev\Contact;

use PHPMailer\PHPMailer\Exception as PHPMailerException;
use PHPMailer\PHPMailer\PHPMailer;
use RuntimeException;

/** Servicio de envío SMTP autenticado en texto plano mediante PHPMailer. */
final class Mailer
{
    public function __construct(
        private readonly Config $config,
    ) {
    }

    /**
     * Envía el mensaje de contacto al buzón configurado manteniendo `From` del dominio y `Reply-To` del visitante.
     *
     * @throws RuntimeException Si falla la conexión o autenticación SMTP.
     */
    public function send(ContactPayload $payload, string $clientIp): void
    {
        $mail = new PHPMailer(true);

        try {
            $mail->isSMTP();
            $mail->Host = $this->config->smtpHost;
            $mail->SMTPAuth = true;
            $mail->Username = $this->config->smtpUser;
            $mail->Password = $this->config->smtpPass;
            $mail->Port = $this->config->smtpPort;
            $mail->SMTPSecure = $this->config->smtpEncryption === 'ssl'
                ? PHPMailer::ENCRYPTION_SMTPS
                : PHPMailer::ENCRYPTION_STARTTLS;
            $mail->Timeout = 15;
            $mail->CharSet = 'UTF-8';
            $mail->isHTML(false);

            $mail->setFrom($this->config->mailFrom, 'Formulario soridev.com');
            $mail->addAddress($this->config->mailTo);
            $mail->addReplyTo($payload->email, $payload->name);

            $mail->Subject = sprintf('[soridev.com] %s — %s', $payload->subject, $payload->name);
            $mail->Body = $this->buildPlainTextBody($payload, $clientIp);

            $mail->send();
        } catch (PHPMailerException $exception) {
            throw new RuntimeException('Error SMTP al enviar el correo: ' . $mail->ErrorInfo, 500, $exception);
        }
    }

    private function buildPlainTextBody(ContactPayload $payload, string $clientIp): string
    {
        $dateUtc = gmdate('Y-m-d H:i:s \U\T\C', $payload->submittedAt);

        return implode("\n", [
            'Nuevo mensaje desde el formulario de contacto de soridev.com',
            str_repeat('-', 60),
            "Nombre:  {$payload->name}",
            "Email:   {$payload->email}",
            "Asunto:  {$payload->subject}",
            "Fecha:   {$dateUtc}",
            "IP:      {$clientIp}",
            str_repeat('-', 60),
            '',
            $payload->message,
            '',
        ]);
    }
}

