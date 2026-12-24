# Resend candidate email
Overlay these files on the latest admin layout. Run the new SQL migration in Supabase before deployment. No new npm dependencies.

Set server-only environment variables:
- RESEND_API_KEY (key permitted to send and retrieve inbound emails)
- RESEND_FROM_EMAIL (verified sender, e.g. Recruitment <careers@example.com>)
- RESEND_REPLY_DOMAIN (dedicated receiving subdomain, e.g. replies.example.com)
- RESEND_WEBHOOK_SECRET (signing secret for this webhook)

Configure sending domain verification and Resend Receiving MX records for the reply subdomain. Register the email.received webhook at https://YOUR-SITE/resend-inbound (check actual Nitro route mount in deployment). Keep existing admin and Supabase credentials. Rebuild and deploy. Send a test message to a candidate test record, reply from that exact address, check history and mark read. Replies are matched by application-specific Reply-To and sender address; forwarded/alternate sender replies are ignored. Sender matching is not cryptographic identity verification. HTML-only messages are represented by a placeholder; attachments are not imported. History is per application, not per unique person; existing external emails are not imported. Outbound accepted does not mean delivered. If history storage fails after sending, check Resend before retrying. No delivery/bounce tracking or RFC thread headers are implemented. The panel polls every 15 seconds while selected. No automatic messages are sent. Test webhook route, signature, database permissions and live email flow before production use.
