export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*", // Or "https://yourdomain.com"
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    // Handle browser CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    try {
      const payload = await request.json();
      const { client, answers, recommendations } = payload;

      if (!client || !client.email || !client.name) {
        return new Response(JSON.stringify({ error: "Missing required fields" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" }
        });
      }

      const clientName = client.name.trim();
      const clientEmail = client.email.trim();
      const clientCompany = client.company ? client.company.trim() : "N/A";
      const clientNotes = client.notes ? client.notes.trim() : "None";

      // -----------------------------------------------------------------
      // EMAIL 1: Notification to YOUR Namecheap Private Email
      // -----------------------------------------------------------------
      const notificationHtml = `
        <h2>Nuevo Lead / Diagnóstico Digital</h2>
        <p><strong>Nombre:</strong> ${clientName}</p>
        <p><strong>Empresa:</strong> ${clientCompany}</p>
        <p><strong>Email:</strong> <a href="mailto:${clientEmail}">${clientEmail}</a></p>
        <p><strong>Notas:</strong> ${clientNotes}</p>
        <hr>
        <h3>Respuestas del Diagnóstico:</h3>
        <pre style="background:#f4f4f4;padding:10px;">${JSON.stringify(answers, null, 2)}</pre>
        <h3>Recomendaciones:</h3>
        <pre style="background:#f4f4f4;padding:10px;">${JSON.stringify(recommendations, null, 2)}</pre>
      `;

      const notifyPromise = fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: `Web Leads <notifications@${env.DOMAIN}>`,
          to: [env.MY_PRIVATE_EMAIL], // Your Namecheap Private Email
          reply_to: clientEmail,
          subject: `[Lead Web] ${clientName} - ${clientCompany}`,
          html: notificationHtml
        })
      });

      // -----------------------------------------------------------------
      // EMAIL 2: Automatic ACK to the USER
      // -----------------------------------------------------------------
      const autoReplyHtml = `
        <div style="font-family: sans-serif; line-height: 1.6; color: #151515;">
          <p>Hola, ${clientName}:</p>
          <p>Gracias por completar nuestro diagnóstico de Presencia Digital.</p>
          <p>Ya recibimos tus respuestas y tu solicitud para <strong>${clientCompany}</strong>. Revisaremos las oportunidades identificadas y nos pondremos en contacto contigo.</p>
          <p>¡Hablemos pronto!</p>
          <p>
            <strong>Valentina Alemán</strong><br>
            Comunicación Estratégica &amp; Dirección Creativa<br>
            <a href="https://${env.DOMAIN}">${env.DOMAIN}</a>
          </p>
        </div>
      `;

      const autoReplyPromise = fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: `Valentina Alemán <hello@${env.DOMAIN}>`,
          to: [clientEmail],
          reply_to: env.MY_PRIVATE_EMAIL, // When client replies, it goes to your Namecheap inbox
          subject: `Recibimos tu solicitud de revisión digital`,
          html: autoReplyHtml
        })
      });

      // Execute both emails concurrently
      const [resNotify, resAutoReply] = await Promise.all([notifyPromise, autoReplyPromise]);

      if (!resNotify.ok) {
        const errText = await resNotify.text();
        throw new Error(`Failed to notify inbox: ${errText}`);
      }

      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    } catch (err) {
      return new Response(JSON.stringify({ success: false, error: err.message }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }
  }
};
