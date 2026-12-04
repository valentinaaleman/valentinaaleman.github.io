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
      const { client, answers, detailedAnswers, recommendations, lang, timestamp } = payload;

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
      const isEn = typeof lang === "string" && lang.trim().toLowerCase().startsWith("en");

      // -----------------------------------------------------------------
      // EMAIL 1: Notification to YOUR Namecheap Private Email
      // -----------------------------------------------------------------
      const formattedAnswersHtml = (detailedAnswers && detailedAnswers.length)
        ? detailedAnswers.map(item => `<p style="margin:6px 0;"><strong>${item.question}</strong> — ${item.answer}</p>`).join("")
        : `<pre style="background:#f4f4f4;padding:10px;">${JSON.stringify(answers, null, 2)}</pre>`;

      const formattedRecommendationsHtml = (recommendations && recommendations.length)
        ? recommendations.map(rec => `<div style="margin:8px 0;padding:10px;background:#f9f9f7;border-left:3px solid #151515;"><strong>${rec.title}</strong><br><small style="color:#666;">${rec.tag || ""}</small><p style="margin:4px 0 0 0;">${rec.desc}</p></div>`).join("")
        : `<pre style="background:#f4f4f4;padding:10px;">${JSON.stringify(recommendations, null, 2)}</pre>`;

      const notificationHtml = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #151515; max-width: 600px;">
          <h2 style="margin-top:0; border-bottom: 1px solid #eee; padding-bottom: 8px;">Nuevo Lead / Diagnóstico Digital — ${clientCompany}</h2>
          <p><strong>Nombre:</strong> ${clientName}</p>
          <p><strong>Empresa:</strong> ${clientCompany}</p>
          <p><strong>Email:</strong> <a href="mailto:${clientEmail}">${clientEmail}</a></p>
          <p><strong>Idioma:</strong> ${isEn ? "English (EN)" : "Español (ES)"}</p>
          <p><strong>Notas:</strong> ${clientNotes}</p>
          <hr>
          <h3>Respuestas del Diagnóstico:</h3>
          ${formattedAnswersHtml}
          <h3>Oportunidades Identificadas:</h3>
          ${formattedRecommendationsHtml}
          <hr>
          <p style="font-size:12px;color:#666;"><strong>Fecha:</strong> ${timestamp || new Date().toISOString()}</p>
        </div>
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
      // EMAIL 2: Automatic ACK to the USER (ES / EN based on payload.lang)
      // -----------------------------------------------------------------
      const autoReplySubject = isEn
        ? `We received your digital review request`
        : `Recibimos tu solicitud de revisión digital`;

      const autoReplyHtml = isEn
        ? `
        <div style="font-family: sans-serif; line-height: 1.6; color: #151515;">
          <p>Hi ${clientName},</p>
          <p>Thank you for completing our Digital Presence assessment.</p>
          <p>We have received your answers and your request for <strong>${clientCompany}</strong>. We will review the identified opportunities and get in touch with you.</p>
          <p>Talk soon!</p>
          <p>
            <strong>Valentina Alemán</strong><br>
            Strategic Communication &amp; Creative Direction<br>
            <a href="https://${env.DOMAIN}">${env.DOMAIN}</a>
          </p>
        </div>
      `
        : `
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
          subject: autoReplySubject,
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
